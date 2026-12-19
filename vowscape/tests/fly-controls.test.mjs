import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { createFlyControls, moveCamera } from "../lib/viewer/fly-controls.ts";
class Canvas extends EventTarget {}
const key = (type, value) =>
  Object.assign(new Event(type, { cancelable: true }), { key: value });

test("free movement follows the view and normalizes diagonal speed", () => {
  const camera = new PerspectiveCamera();
  camera.rotateY(Math.PI / 2);
  moveCamera(camera, 0, 0, 1, 2);
  assert.ok(Math.abs(camera.position.x + 2) < 1e-8);
  assert.ok(Math.abs(camera.position.z) < 1e-8);
  camera.position.set(0, 0, 0);
  moveCamera(camera, 1, 1, 1, 2);
  assert.ok(Math.abs(camera.position.length() - 2) < 1e-8);
});

test("held-key movement is time based and stops on blur and disable", () => {
  const camera = new PerspectiveCamera();
  const canvas = new Canvas();
  const controls = createFlyControls(camera, canvas);
  controls.setEnabled(true);
  controls.setSpeed(3);
  canvas.dispatchEvent(key("keydown", "w"));
  for (let i = 0; i < 20; i++) controls.update(0.05);
  assert.ok(Math.abs(camera.position.z + 3) < 1e-8);
  canvas.dispatchEvent(new Event("blur"));
  const stopped = camera.position.clone();
  controls.update(0.05);
  assert.ok(camera.position.equals(stopped));
  controls.setEnabled(false);
  canvas.dispatchEvent(key("keydown", "e"));
  controls.update(0.05);
  assert.ok(camera.position.equals(stopped));
  controls.setEnabled(true);
  controls.update(0.05);
  assert.ok(camera.position.equals(stopped));
  controls.dispose();
});

test("keyup, reset stop, and disposal prevent stuck movement; long frames are capped", () => {
  const camera = new PerspectiveCamera();
  const canvas = new Canvas();
  const controls = createFlyControls(camera, canvas);
  controls.setEnabled(true);
  canvas.dispatchEvent(key("keydown", "e"));
  controls.update(10);
  assert.ok(Math.abs(camera.position.y - 0.15) < 1e-8);
  canvas.dispatchEvent(key("keyup", "e"));
  controls.update(0.05);
  assert.ok(Math.abs(camera.position.y - 0.15) < 1e-8);
  canvas.dispatchEvent(key("keydown", "w"));
  controls.stop();
  controls.update(0.05);
  assert.equal(camera.position.z, 0);
  controls.dispose();
  controls.setEnabled(true);
  canvas.dispatchEvent(key("keydown", "w"));
  controls.nudge(0, 0, 1);
  controls.update(0.05);
  assert.equal(camera.position.z, 0);
  assert.ok(
    camera.position
      .clone()
      .sub(new Vector3(0, 0.15, 0))
      .length() < 1e-8
  );
});
