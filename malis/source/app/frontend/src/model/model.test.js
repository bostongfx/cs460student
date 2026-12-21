// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { letterbox, letterboxGeometry } from "./preprocess.js";
import { candidates, nms, toPhotoBoxes } from "./postprocess.js";

test("letterbox geometry pads only to a multiple of 32, split evenly (as Ultralytics)", () => {
  assert.deepEqual(letterboxGeometry(4032, 3016, 1024, 32), { scale: 1024 / 4032, newW: 1024, newH: 766, left: 0, top: 1, inW: 1024, inH: 768 });
  const g = letterboxGeometry(1920, 1080, 1024, 32);
  assert.deepEqual([g.inW, g.inH, g.left, g.top], [1024, 576, 0, 0]);
  const tall = letterboxGeometry(1000, 3000, 1024, 32);
  assert.equal(tall.inH, 1024);
  assert.equal(tall.inW % 32, 0);
});

test("letterbox keeps a flat colour flat and pads with grey 114, in CHW order", () => {
  const w = 300, h = 200;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) rgba.set([10, 100, 200, 255], i * 4);
  const r = letterbox(rgba, w, h, 64, 32); // 64 x 43 image, padded to 64 x 64
  assert.deepEqual([r.inW, r.inH, r.newH], [64, 64, 43]);
  const plane = r.inW * r.inH;
  const at = (ch, x, y) => Math.round(r.tensor[ch * plane + y * r.inW + x] * 255);
  assert.deepEqual([at(0, 30, r.top + 10), at(1, 30, r.top + 10), at(2, 30, r.top + 10)], [10, 100, 200]);
  assert.deepEqual([at(0, 30, 0), at(1, 30, 63), at(2, 0, 0)], [114, 114, 114]);
});

// Build a fake [1, 4 + classes, anchors] output from rows of [cx, cy, w, h, ...scores].
function fakeOutput(rows) {
  const n = rows.length, size = rows[0].length;
  const out = new Float32Array(size * n);
  rows.forEach((r, a) => r.forEach((v, k) => (out[k * n + a] = v)));
  return out;
}

test("candidates keep each anchor's best class above the threshold (strictly)", () => {
  const out = fakeOutput([
    [50, 50, 20, 20, 0.9, 0.1],
    [80, 80, 10, 10, 0.01, 0.005], // equal to the threshold: dropped
    [20, 30, 4, 6, 0.2, 0.6],
  ]);
  const c = candidates(out, 3, 2, 0.01);
  assert.equal(c.length, 2);
  assert.deepEqual(c[0], { classId: 0, confidence: c[0].confidence, x1: 40, y1: 40, x2: 60, y2: 60 });
  assert.equal(c[1].classId, 1);
});

test("NMS drops overlapping boxes of the same class only", () => {
  const box = (classId, confidence, x1) => ({ classId, confidence, x1, y1: 0, x2: x1 + 10, y2: 10 });
  const kept = nms([box(0, 0.5, 1), box(0, 0.9, 0), box(1, 0.4, 0), box(0, 0.3, 50)], 0.5, 1000);
  assert.deepEqual(kept.map((b) => [b.classId, b.confidence]), [[0, 0.9], [1, 0.4], [0, 0.3]]);
  assert.equal(nms([box(0, 0.9, 0), box(0, 0.8, 50)], 0.5, 1).length, 1); // max_det
});

test("boxes map back from the padded input to the photo, clamped and rounded like the server", () => {
  const g = letterboxGeometry(4032, 3016, 1024, 32); // top padding of 1 px
  const [b] = toPhotoBoxes([{ classId: 2, confidence: 0.123456, x1: 10, y1: 1, x2: 30, y2: 2000 }], g, 4032, 3016);
  assert.deepEqual(b, { class_id: 2, confidence: 0.1235, x1: 39.4, y1: 0, x2: 118.1, y2: 3016 });
});
