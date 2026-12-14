import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import {
  canStand,
  enterWalk,
  moveOnFloor,
  validateWalkConfig,
} from "../lib/viewer/walk-controls.ts";
import { createFlyControls } from "../lib/viewer/fly-controls.ts";
const config = {
  floorHeight: 0.85,
  eyeHeight: 1.5,
  radius: 0.25,
  bounds: { minX: -4, maxX: 4, minZ: -4, maxZ: 4 },
  obstacles: [{ minX: -1, maxX: 1, minZ: -1.1, maxZ: -1 }],
  start: [0, 2],
  lookAt: [0, -2],
};

test("walking holds eye height while looking upward and ignores vertical motion", () => {
  const camera = new PerspectiveCamera();
  enterWalk(camera, config, true);
  camera.rotateX(Math.PI / 3);
  moveOnFloor(camera, config, 0, 1, 0.5);
  assert.ok(Math.abs(camera.position.y - 2.35) < 1e-8);
  assert.ok(Math.abs(camera.position.z - 1.5) < 1e-8);
});
test("footprint stops at outer bounds and substeps cannot tunnel through a thin obstacle", () => {
  const camera = new PerspectiveCamera();
  enterWalk(camera, config, true);
  moveOnFloor(camera, config, 0, 1, 20);
  assert.ok(camera.position.z >= -0.75 - 1e-8);
  assert.ok(canStand(config, camera.position.x, camera.position.z));
  moveOnFloor(camera, config, 1, 0, 20);
  assert.ok(camera.position.x <= 3.75 + 1e-8);
  assert.ok(canStand(config, camera.position.x, camera.position.z));
});
test("entering from outside returns to safe spawn; reset clears height drift and restores heading", () => {
  const camera = new PerspectiveCamera();
  camera.position.set(100, 100, 100);
  enterWalk(camera, config);
  assert.deepEqual(camera.position.toArray(), [0, 2.35, 2]);
  camera.position.set(2, 20, 1);
  enterWalk(camera, config);
  assert.deepEqual(camera.position.toArray(), [2, 2.35, 1]);
  enterWalk(camera, config, true);
  assert.deepEqual(camera.position.toArray(), [0, 2.35, 2]);
});
test("configuration rejects unsafe starts, invalid values, and an unusable walking area", () => {
  validateWalkConfig(config);
  assert.throws(() => validateWalkConfig({ ...config, start: [0, -1] }));
  assert.throws(() => validateWalkConfig({ ...config, radius: 10 }));
  assert.equal(canStand(config, NaN, 0), false);
});
test("walk keyboard resolver keeps motion horizontal and does not capture Q/E flight keys", () => {
  const camera = new PerspectiveCamera();
  enterWalk(camera, config, true);
  const canvas = new EventTarget();
  const controls = createFlyControls(camera, canvas, {
    vertical: false,
    move: (eye, right, _up, forward, distance) =>
      moveOnFloor(eye, config, right, forward, distance),
  });
  controls.setEnabled(true);
  const event = Object.assign(new Event("keydown", { cancelable: true }), {
    key: "e",
  });
  canvas.dispatchEvent(event);
  assert.equal(event.defaultPrevented, false);
  controls.update(0.05);
  assert.equal(camera.position.y, 2.35);
  controls.nudge(0, 1, 1);
  assert.equal(camera.position.y, 2.35);
  controls.dispose();
});
