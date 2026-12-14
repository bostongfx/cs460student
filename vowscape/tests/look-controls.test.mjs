import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3, Euler } from "three";
import { rotateView, createLookControls } from "../lib/viewer/look-controls.ts";

class Canvas extends EventTarget {
  captured = new Set();
  focus() {}
  hasPointerCapture(id) {
    return this.captured.has(id);
  }
  setPointerCapture(id) {
    this.captured.add(id);
  }
  releasePointerCapture(id) {
    this.captured.delete(id);
  }
}
function event(type, fields) {
  return Object.assign(new Event(type, { cancelable: true }), fields);
}

test("looking up changes pitch without moving the camera", () => {
  const camera = new PerspectiveCamera();
  camera.position.set(5, 2, 8);
  const before = camera.position.clone();
  rotateView(camera, 0, Math.PI / 4);
  assert.deepEqual(camera.position, before);
  assert.ok(camera.getWorldDirection(new Vector3()).y > 0.7);
});

test("pitch is bounded and looking retains a level horizon", () => {
  const camera = new PerspectiveCamera();
  rotateView(camera, Math.PI / 3, 10);
  const up = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
  assert.ok(Math.abs(up.x - (85 * Math.PI) / 180) < 1e-8);
  assert.ok(Math.abs(up.z) < 1e-8);
  rotateView(camera, 0, -10);
  assert.ok(camera.getWorldDirection(new Vector3()).y < -0.99);
});

test("drag and arrow keys work only when enabled; disposal removes listeners and releases capture", () => {
  const camera = new PerspectiveCamera();
  const canvas = new Canvas();
  const controls = createLookControls(camera, canvas);
  const initial = camera.quaternion.clone();
  canvas.dispatchEvent(event("keydown", { key: "ArrowUp" }));
  assert.ok(camera.quaternion.equals(initial));
  controls.setEnabled(true);
  canvas.dispatchEvent(event("keydown", { key: "ArrowUp" }));
  assert.ok(camera.getWorldDirection(new Vector3()).y > 0);
  canvas.dispatchEvent(
    event("pointerdown", { button: 0, pointerId: 1, clientX: 0, clientY: 100 })
  );
  canvas.dispatchEvent(
    event("pointermove", { pointerId: 1, clientX: 20, clientY: 0 })
  );
  assert.ok(camera.getWorldDirection(new Vector3()).y > 0);
  assert.deepEqual(camera.position, new Vector3());
  assert.ok(canvas.captured.has(1));
  controls.dispose();
  assert.equal(canvas.captured.size, 0);
  const after = camera.quaternion.clone();
  controls.setEnabled(true);
  canvas.dispatchEvent(event("keydown", { key: "ArrowUp" }));
  canvas.dispatchEvent(
    event("pointermove", { pointerId: 1, clientX: 20, clientY: -100 })
  );
  assert.ok(camera.quaternion.equals(after));
});
