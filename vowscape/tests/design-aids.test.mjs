import test from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import {
  snapTransform,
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

test("position snapping rounds moved axes and preserves rotation and untouched coordinates", () => {
  const candidate = { ...item, x: -0.38, yaw: 0.3 };
  const snapped = snapTransform(item, candidate, DEFAULT_DESIGN_AIDS);
  assert.equal(snapped.x, -0.5);
  assert.equal(snapped.z, item.z);
  assert.equal(snapped.yaw, candidate.yaw);
  assert.deepEqual(
    snapTransform(item, candidate, {
      ...DEFAULT_DESIGN_AIDS,
      positionSnap: false,
    }),
    candidate
  );
});

test("grid visibility follows settings and scene resources are cleaned up", () => {
  const scene = new Scene();
  const aids = createDesignAids(
    scene,
    { minX: -2, maxX: 2, minZ: -2, maxZ: 2 },
    0.85
  );
  const root = scene.getObjectByName("design-placement-aids");
  aids.update(true, DEFAULT_DESIGN_AIDS);
  assert.equal(root.visible, true);
  assert.equal(root.children[0].visible, true);
  aids.update(true, { ...DEFAULT_DESIGN_AIDS, grid: false });
  assert.equal(root.children[0].visible, false);
  aids.update(false, DEFAULT_DESIGN_AIDS);
  assert.equal(root.visible, false);
  aids.dispose();
  assert.equal(scene.children.length, 0);
});
