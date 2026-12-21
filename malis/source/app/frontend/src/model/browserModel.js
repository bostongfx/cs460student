// The model, run in the browser (see worker.js). Exported model files live in public/model/,
// written by scripts/export_web_model.py.

const asset = (name) => new URL(`${import.meta.env.BASE_URL}model/${name}`, location.href).href;
const MODEL_URL = asset("best.onnx");
const META_URL = asset("model.json");

let worker = null;
let nextId = 1;
const pending = new Map(); // message id -> { resolve, reject }

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
  worker.onmessage = ({ data: { id, result, error } }) => {
    const p = pending.get(id);
    pending.delete(id);
    if (error) p?.reject(new Error(error));
    else p?.resolve(result);
  };
  return worker;
}

/** Class list: [{ id, name, color, default_cutoff }]. */
export async function loadClasses() {
  const res = await fetch(META_URL);
  if (!res.ok) throw new Error(`model.json: HTTP ${res.status}`);
  return (await res.json()).classes;
}

/**
 * Predict boxes on a loaded <img>. Resolves to { width, height, boxes: [{ class_id, confidence, x1, y1, x2, y2 }] },
 * the same shape as the Python server's /api/predict. Images are processed one after another.
 */
export async function predictImage(img) {
  const bitmap = await createImageBitmap(img); // decoded pixels, with the photo's EXIF rotation applied
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    getWorker().postMessage({ id, bitmap, modelUrl: MODEL_URL, metaUrl: META_URL }, [bitmap]);
  });
}
