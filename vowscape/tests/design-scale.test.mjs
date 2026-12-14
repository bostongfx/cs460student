import test from "node:test";
import assert from "node:assert/strict";
import { itemFootprints, canPlace } from "../lib/viewer/design-placement.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";
import {
  fitsTabletop,
  snapToSupport,
  resolveSupports,
} from "../lib/viewer/support-surfaces.ts";

const dinner = {
  center: [0, 0],
  floorHeight: 0,
  length: 8,
  width: 2,
  seatsPerSide: 4,
};
const mirror = {
  id: "mirror",
  kind: "mirror",
  x: 0,
  z: 0,
  yaw: 0,
  dancing: false,
};
const area = { minX: -2, maxX: 2, minZ: -2, maxZ: 2 };
test("imported model scaling updates rotated footprints, height, obstacle checks and boundaries", () => {
  const small = { ...mirror, scale: 0.5, y: 1 };
  const box = itemFootprints(small, dinner)[0];
  assert.equal(box.minX, -0.25);
  assert.equal(box.maxX, 0.25);
  assert.equal(box.minY, 1);
  assert.equal(box.maxY, 1.9);
  const rotated = itemFootprints({ ...small, yaw: Math.PI / 2 }, dinner)[0];
  assert.ok(Math.abs(rotated.maxZ - 0.25) < 1e-8);
  assert.ok(Math.abs(rotated.maxX - 0.04) < 1e-8);
  const obstacles = [{ minX: 0.8, maxX: 1, minZ: -0.2, maxZ: 0.2 }];
  assert.equal(canPlace(small, [small], dinner, area, obstacles), true);
  assert.equal(
    canPlace({ ...small, scale: 3 }, [], dinner, area, obstacles),
    false
  );
  assert.equal(
    canPlace({ ...small, x: 1.5, scale: 1 }, [], dinner, area, []),
    false
  );
  assert.equal(canPlace({ ...small, x: 1.5 }, [], dinner, area, []), true);
  const raised = { ...mirror, id: "raised", y: 1.5 };
  assert.equal(
    canPlace({ ...mirror, scale: 0.5 }, [raised], dinner, area, []),
    true
  );
  assert.equal(canPlace(mirror, [raised], dinner, area, []), false);
});
test("layouts retain size, default old objects to original size, and reject unsafe scales", () => {
  const document = (item) => ({ version: 1, venueId: "test", items: [item] });
  assert.equal(parseLayout(document(mirror), "test").items[0].scale ?? 1, 1);
  assert.equal(
    parseLayout(
      JSON.parse(JSON.stringify(document({ ...mirror, scale: 1.37 }))),
      "test"
    ).items[0].scale,
    1.37
  );
  for (const scale of [NaN, Infinity, 0, -1, 0.09, 3.01, "2", null])
    assert.throws(() => parseLayout(document({ ...mirror, scale }), "test"));
});
test("tabletop containment includes the resized base and rejects overhanging saved attachments", () => {
  const table = { ...mirror, id: "table", kind: "dinner" };
  const vase = {
    ...mirror,
    id: "vase",
    kind: "flower-vase",
    z: 0.6,
    scale: 0.5,
  };
  assert.equal(fitsTabletop(vase, table, dinner), true);
  assert.equal(fitsTabletop({ ...vase, scale: 2 }, table, dinner), false);
  const attached = snapToSupport(undefined, vase, [table], dinner);
  assert.equal(attached.support.tableId, table.id);
  assert.throws(
    () => resolveSupports([table, { ...attached, scale: 2 }], dinner),
    /edges/
  );
});
