// Web Worker: runs the YOLO model with ONNX Runtime Web (WebAssembly), off the main thread so the
// page stays responsive. Messages in: { id, bitmap (ImageBitmap) }. Out: { id, result } or { id, error }.
import * as ort from "onnxruntime-web/wasm";
import wasmUrl from "onnxruntime-web/ort-wasm-simd-threaded.wasm?url";
import glueUrl from "onnxruntime-web/ort-wasm-simd-threaded.mjs?url";
import { candidates, nms, toPhotoBoxes } from "./postprocess.js";
import { letterbox } from "./preprocess.js";

// Serve ONNX Runtime's WebAssembly from this site (no CDN). GitHub Pages can't enable the headers
// multi-threading needs, so use one thread unless the page happens to allow more.
ort.env.wasm.wasmPaths = { wasm: wasmUrl, mjs: glueUrl };
ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;

let ready = null; // Promise of { session, meta }, created by the first message

async function load(modelUrl, metaUrl) {
  const [session, meta] = await Promise.all([
    ort.InferenceSession.create(modelUrl, { executionProviders: ["wasm"] }),
    fetch(metaUrl).then((r) => r.json()),
  ]);
  return { session, meta };
}

async function predict(bitmap, { session, meta }) {
  const { width, height } = bitmap;
  const ctx = new OffscreenCanvas(width, height).getContext("2d", { willReadFrequently: true });
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  const rgba = ctx.getImageData(0, 0, width, height).data;

  const input = letterbox(rgba, width, height, meta.imgsz, meta.stride);
  const feeds = { [session.inputNames[0]]: new ort.Tensor("float32", input.tensor, [1, 3, input.inH, input.inW]) };
  const output = (await session.run(feeds))[session.outputNames[0]];
  const [, rows, numAnchors] = output.dims;

  const found = candidates(output.data, numAnchors, rows - 4, meta.min_conf);
  const kept = nms(found, meta.iou, meta.max_det);
  return { width, height, boxes: toPhotoBoxes(kept, input, width, height) };
}

async function handle({ id, bitmap, modelUrl, metaUrl }) {
  try {
    // If loading fails (e.g. offline), forget it so the next photo tries again.
    ready ??= load(modelUrl, metaUrl).catch((e) => {
      ready = null;
      throw e;
    });
    const result = await predict(bitmap, await ready);
    self.postMessage({ id, result });
  } catch (e) {
    self.postMessage({ id, error: e?.message ?? String(e) });
  }
}

// One photo at a time: a session must not run twice at once.
let queue = Promise.resolve();
self.onmessage = ({ data }) => {
  queue = queue.then(() => handle(data));
};
