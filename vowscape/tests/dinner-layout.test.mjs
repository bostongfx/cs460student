import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { createDinnerLayout, dinnerPlan } from "../lib/viewer/dinner-layout.ts";
import {
  canStand,
  enterWalk,
  moveOnFloor,
  validateWalkConfig,
} from "../lib/viewer/walk-controls.ts";
import { PerspectiveCamera } from "three";
import { getVenue } from "../lib/venues.ts";

const capture = getVenue("capitoline-courtyard").capture;

test("Capitoline dinner seats face inward and fit within the walking area without blocking spawn", () => {
  const plan = dinnerPlan(capture.dinner);
  assert.equal(plan.seats.length, 26);
  for (const seat of plan.seats) {
    const toCenter = new Vector3(
      capture.dinner.center[0] - seat.x,
      0,
      capture.dinner.center[1] - seat.z
    );
    const forward = new Vector3(-Math.sin(seat.yaw), 0, -Math.cos(seat.yaw));
    assert.ok(toCenter.dot(forward) > 0);
  }
  const walk = {
    ...capture.walk,
    obstacles: [...capture.walk.obstacles, ...plan.footprints],
  };
  validateWalkConfig(walk);
  for (const box of plan.footprints) {
    assert.ok(box.minX >= walk.bounds.minX && box.maxX <= walk.bounds.maxX);
    assert.ok(box.minZ >= walk.bounds.minZ && box.maxZ <= walk.bounds.maxZ);
  }
  assert.equal(canStand(walk, ...capture.dinner.center), false);
  const camera = new PerspectiveCamera();
  enterWalk(camera, walk, true);
  camera.position.set(capture.dinner.center[0], camera.position.y, 3);
  camera.lookAt(capture.dinner.center[0], camera.position.y, -3);
  moveOnFloor(camera, walk, 0, 1, 10);
  assert.ok(camera.position.z >= capture.dinner.width / 2 + walk.radius - 1e-8);
});

test("rendered preset uses the configured location and owns disposable GPU resources", () => {
  const dinner = createDinnerLayout(capture.dinner);
  dinner.root.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(dinner.root);
  assert.ok(
    bounds.min.x < capture.dinner.center[0] &&
      bounds.max.x > capture.dinner.center[0]
  );
  assert.ok(
    bounds.min.y <= capture.dinner.floorHeight &&
      bounds.max.y > capture.dinner.floorHeight + 0.7
  );
  const geometries = new Set(),
    materials = new Set();
  dinner.root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.material) materials.add(object.material);
  });
  let disposed = 0;
  for (const resource of [...geometries, ...materials])
    resource.addEventListener("dispose", () => disposed++);
  dinner.dispose();
  dinner.dispose();
  assert.equal(disposed, geometries.size + materials.size);
  assert.equal(dinner.root.children.length, 0);
});
