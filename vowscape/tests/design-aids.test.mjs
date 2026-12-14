import test from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import {
  snapTransform,
  alignedAxes,
  createDesignAids,
  DEFAULT_DESIGN_AIDS,
} from "../lib/viewer/design-aids.ts";
const item = {
  id: "a",
  kind: "flowers",
  x: 0.13,
  z: 1.12,
  yaw: 0.04,
  dancing: false,
};
test("snapping rounds moved axes and rotations while preserving untouched imported coordinates", () => {
  const snapped = snapTransform(
    item,
    { ...item, x: -0.38, yaw: 0.3 },
    { ...DEFAULT_DESIGN_AIDS, rotationSnap: true }
  );
  assert.equal(snapped.x, -0.5);
  assert.equal(snapped.z, item.z);
  assert.ok(Math.abs(snapped.yaw - Math.PI / 12) < 1e-10);
  const free = {
    ...DEFAULT_DESIGN_AIDS,
    positionSnap: false,
    rotationSnap: false,
  };
  const candidate = { ...item, x: 0.183, z: 0.615, yaw: 0.37 };
  assert.deepEqual(snapTransform(item, candidate, free), candidate);
});
test("alignment excludes self and requires matching centers rather than merely nearby objects", () => {
  assert.deepEqual(alignedAxes(item, [item]), {
    x: false,
    z: false,
    grid: false,
  });
  const selected = { ...item, x: 0.25, z: -0.5 };
  assert.deepEqual(
    alignedAxes(selected, [selected, { ...item, id: "b", x: 0.25, z: 3 }]),
    { x: true, z: false, grid: true }
  );
  assert.equal(
    alignedAxes(item, [item, { ...item, id: "b", x: 0.14, z: 3 }]).x,
    false
  );
});
test("aids honor grid/guide switches, hide in Explore, and clean up scene resources", () => {
  const scene = new Scene();
  const aids = createDesignAids(
    scene,
    { minX: -2, maxX: 2, minZ: -2, maxZ: 2 },
    0.85
  );
  const root = scene.getObjectByName("design-placement-aids");
  const selected = { ...item, x: 0, z: 0 };
  const items = [selected, { ...item, id: "b", x: 0, z: 1 }];
  aids.update(true, DEFAULT_DESIGN_AIDS, selected, items);
  assert.equal(root.visible, true);
  assert.deepEqual(
    root.children.map((child) => child.visible),
    [true, true, false, true]
  );
  aids.update(
    true,
    { ...DEFAULT_DESIGN_AIDS, grid: false, guides: false },
    selected,
    items
  );
  assert.ok(root.children.every((child) => !child.visible));
  aids.update(false, DEFAULT_DESIGN_AIDS, selected, items);
  assert.equal(root.visible, false);
  aids.dispose();
  assert.equal(scene.children.length, 0);
});
