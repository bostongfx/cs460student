import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveSupports,
  snapToSupport,
  fitsTabletop,
} from "../lib/viewer/support-surfaces.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";
const dinner = {
  center: [0, 0],
  floorHeight: 0,
  length: 8,
  width: 2,
  seatsPerSide: 4,
};
const table = {
  id: "table",
  kind: "dinner",
  x: 3,
  z: 2,
  yaw: 0,
  dancing: false,
};
const flower = {
  id: "flower",
  kind: "flowers",
  x: 4,
  z: 2,
  yaw: 0,
  dancing: false,
};

test("table-local attachments follow rotation and elevation without drift", () => {
  const child = snapToSupport(flower, flower, [table], dinner);
  assert.equal(child.support.x, 1);
  const rotated = { ...table, y: 2, yaw: Math.PI / 2 };
  const result = resolveSupports([rotated, child], dinner)[1];
  assert.ok(Math.abs(result.x - 3) < 1e-8);
  assert.ok(Math.abs(result.z - 1) < 1e-8);
  assert.equal(result.y, 2.8);
  assert.equal(result.yaw, Math.PI / 2);
  assert.equal(fitsTabletop(result, rotated, dinner), true);
});

test("usable edges include the whole rotated base; unsuitable objects do not attach", () => {
  assert.equal(fitsTabletop({ ...flower, z: 2.9 }, table, dinner), false);
  const angled = { ...table, yaw: Math.PI / 4 };
  const child = snapToSupport(
    undefined,
    { ...flower, x: 3, yaw: Math.PI / 4 },
    [angled],
    dinner
  );
  assert.equal(child.support.tableId, table.id);
  for (const kind of ["guest", "mirror", "arch", "flower-stand"]) {
    assert.equal(
      snapToSupport(undefined, { ...flower, kind }, [table], dinner).support,
      undefined
    );
  }
});

test("invalid, missing, and overhanging supports are rejected", () => {
  const child = snapToSupport(undefined, flower, [table], dinner);
  for (const support of [
    { ...child.support, tableId: "missing" },
    { ...child.support, x: NaN },
  ]) {
    assert.throws(() =>
      parseLayout(
        { version: 1, venueId: "test", items: [table, { ...child, support }] },
        "test"
      )
    );
  }
  assert.throws(
    () =>
      resolveSupports(
        [table, { ...child, support: { ...child.support, z: 2 } }],
        dinner
      ),
    /edges/
  );
});

test("resized tables carry decorations at scaled offsets and height while preserving decoration size", () => {
  const child = snapToSupport(
    undefined,
    { ...flower, scale: 0.5 },
    [table],
    dinner
  );
  const enlarged = { ...table, scale: 2, y: 0.3, yaw: Math.PI / 2 };
  const result = resolveSupports([enlarged, child], dinner)[1];
  assert.ok(Math.abs(result.x - table.x) < 1e-8);
  assert.ok(Math.abs(result.z - (table.z - 2)) < 1e-8);
  assert.ok(Math.abs(result.y - 1.9) < 1e-8);
  assert.equal(result.scale, 0.5);
  const reattached = snapToSupport(result, result, [enlarged], dinner);
  assert.ok(Math.abs(reattached.support.x - child.support.x) < 1e-8);
  const tiny = { ...table, scale: 0.1 };
  assert.throws(
    () => resolveSupports([tiny, { ...child, scale: 1 }], dinner),
    /edges/
  );
  assert.doesNotThrow(() => resolveSupports([tiny, child], dinner, false));
});
