import test from "node:test";
import assert from "node:assert/strict";
import { Scene, Group, PerspectiveCamera, Vector3, Box3 } from "three";
import { indexedDB } from "fake-indexeddb";
import { createDesignManager } from "../lib/viewer/design-manager.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";
import { createDesignObject } from "../lib/viewer/design-factory.ts";
import { getVenue } from "../lib/venues.ts";
import { saveLayout, loadLayout } from "../lib/viewer/layout-storage.ts";

class Canvas extends EventTarget {
  style = {};
  captured = new Set();
  setPointerCapture(id) {
    this.captured.add(id);
  }
  hasPointerCapture(id) {
    return this.captured.has(id);
  }
  releasePointerCapture(id) {
    this.captured.delete(id);
  }
  ownerDocument = { pointerLockElement: null };
  getBoundingClientRect() {
    return { left: 0, top: 0, width: 800, height: 600 };
  }
}
function fixture() {
  const capture = getVenue("capitoline-courtyard").capture;
  const scene = new Scene(),
    root = new Group();
  scene.add(root);
  let snapshot, footprints;
  const canvas = new Canvas();
  const camera = new PerspectiveCamera(50, 800 / 600, 0.1, 100);
  camera.position.set(0, 10, 25);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  const dragEvents = [];
  const manager = createDesignManager({
    scene,
    root,
    camera,
    canvas,
    venueId: "capitoline-courtyard",
    dinner: capture.dinner,
    floor: capture.walk.floorHeight,
    area: capture.walk.bounds,
    obstacles: [
      ...capture.walk.obstacles,
      { minX: 4.65, maxX: 5.35, minZ: 4.65, maxZ: 5.35 },
    ],
    onChange: (value) => {
      snapshot = value;
    },
    onFootprints: (value) => {
      footprints = value;
    },
    onDrag: (value) => dragEvents.push(value),
    onNotice: () => {},
  });
  return {
    manager,
    camera,
    canvas,
    dragEvents,
    root,
    scene,
    snapshot: () => snapshot,
    footprints: () => footprints,
  };
}

test("all four add tools create real objects; duplication/deletion and selection update scene and colliders", () => {
  const f = fixture();
  try {
    assert.equal(f.snapshot().items.length, 1);
    for (const kind of ["flowers", "arch", "guest"])
      assert.equal(f.manager.add(kind).ok, true);
    assert.equal(f.root.children.length, 4);
    assert.equal(f.snapshot().items.length, 4);
    assert.equal(
      f.snapshot().items.find((item) => item.id === f.snapshot().selectedId)
        .kind,
      "guest"
    );
    assert.equal(f.manager.duplicate().ok, true);
    assert.equal(f.snapshot().items.length, 5);
    assert.equal(f.manager.remove().ok, true);
    assert.equal(f.snapshot().items.length, 4);
    assert.ok(f.footprints().length >= 30);
    assert.equal(f.manager.restore().ok, true);
    assert.equal(f.snapshot().items.length, 1);
    f.manager.select(f.snapshot().items[0].id);
    assert.equal(f.manager.remove().ok, true);
    assert.equal(f.root.children.length, 0);
    assert.equal(f.footprints().length, 0);
    assert.equal(f.manager.add("dinner").ok, true);
  } finally {
    f.manager.dispose();
  }
});
test("moving/rotating enforces placement and keeps invalid changes atomic", () => {
  const f = fixture();
  try {
    f.manager.setEnabled(true);
    f.manager.select(f.snapshot().items[0].id);
    assert.equal(f.manager.transform(-1, 0.25, Math.PI / 12).ok, true);
    const previous = f.manager.export();
    assert.equal(f.manager.transform(100, 0, 0).ok, false);
    assert.deepEqual(f.manager.export(), previous);
    assert.equal(f.manager.restore().ok, true);
    assert.equal(f.manager.add("dinner").ok, true);
    const copy = f.manager.export();
    copy.items[1].x = copy.items[0].x;
    copy.items[1].z = copy.items[0].z;
    copy.items[1].yaw = copy.items[0].yaw;
    assert.equal(f.manager.replace(copy).ok, false);
    assert.equal(f.snapshot().items.length, 2);
  } finally {
    f.manager.dispose();
  }
});
test("JSON round trip preserves transforms and dance state, and rejects wrong venues or unknown kinds", () => {
  const f = fixture();
  try {
    f.manager.add("guest");
    f.manager.toggleDance();
    const doc = JSON.parse(JSON.stringify(f.manager.export()));
    const g = fixture();
    try {
      assert.equal(g.manager.replace(doc).ok, true);
      assert.deepEqual(g.manager.export(), doc);
    } finally {
      g.manager.dispose();
    }
    assert.throws(
      () => parseLayout({ ...doc, venueId: "other" }, "capitoline-courtyard"),
      /different environment/
    );
    const bad = structuredClone(doc);
    bad.items[0].kind = "script";
    assert.throws(() => parseLayout(bad, "capitoline-courtyard"));
    const duplicate = structuredClone(doc);
    duplicate.items[1].id = duplicate.items[0].id;
    assert.throws(() => parseLayout(duplicate, "capitoline-courtyard"));
  } finally {
    f.manager.dispose();
  }
});
test("skinned guest animates and pause keeps its pose", () => {
  const dinner = getVenue("capitoline-courtyard").capture.dinner;
  const guest = createDesignObject("guest", dinner);
  try {
    const body = guest.root.getObjectByName("body");
    const before = body.position.y;
    guest.update(0.2, true);
    assert.notEqual(body.position.y, before);
    const pose = body.position.y;
    guest.update(0.2, false);
    assert.equal(body.position.y, pose);
  } finally {
    guest.dispose();
  }
});
test("dispose releases design helpers and all objects without leaving scene children", () => {
  const f = fixture();
  f.manager.add("flowers");
  f.manager.dispose();
  f.manager.dispose();
  assert.equal(f.root.children.length, 0);
  assert.deepEqual(f.scene.children, [f.root]);
});
test("IndexedDB writes only completed saves and reads the exact versioned layout", async () => {
  globalThis.indexedDB = indexedDB;
  const f = fixture();
  try {
    assert.equal(await loadLayout("new-test-venue"), undefined);
    f.manager.add("flowers");
    const doc = f.manager.export();
    await saveLayout(doc);
    assert.deepEqual(await loadLayout(doc.venueId), doc);
  } finally {
    f.manager.dispose();
    delete globalThis.indexedDB;
  }
  await assert.rejects(
    saveLayout({ version: 1, venueId: "x", items: [] }),
    /unavailable/
  );
});

test("guest controls survive duplication and storage without sharing mutable settings", () => {
  const f = fixture();
  try {
    assert.equal(f.manager.add("guest").ok, true);
    assert.equal(
      f.manager.configureGuest({
        motion: "idle",
        speed: 1.5,
        outfit: "#aabbcc",
        skeleton: true,
      }).ok,
      true
    );
    const original = f.manager
      .export()
      .items.find((item) => item.kind === "guest");
    assert.equal(f.manager.duplicate().ok, true);
    assert.deepEqual(f.manager.selected().guest, original.guest);
    assert.equal(f.manager.configureGuest({ outfit: "#ff0000" }).ok, true);
    assert.equal(
      f.manager.export().items.find((item) => item.id === original.id).guest
        .outfit,
      "#aabbcc"
    );
    const saved = f.manager.export();
    const exportedCopy = f.manager.export();
    exportedCopy.items.find((item) => item.id === original.id).guest.speed =
      999;
    assert.equal(f.manager.replace(saved).ok, true);
    assert.deepEqual(f.manager.export(), saved);
    f.manager.select(original.id);
    assert.equal(f.manager.configureGuest({ speed: 999 }).ok, false);
    assert.deepEqual(f.manager.export(), saved);
  } finally {
    f.manager.dispose();
  }
});

test("female guests retain their character and dress settings through duplication and layout reload", () => {
  const f = fixture();
  try {
    assert.equal(
      f.manager.add("guest", undefined, {
        character: "female",
        outfit: "#bb4466",
      }).ok,
      true
    );
    assert.equal(f.manager.selected().guest.character, "female");
    assert.equal(f.root.children.at(-1).getObjectByName("dress").visible, true);
    assert.equal(f.manager.duplicate().ok, true);
    assert.equal(f.manager.selected().guest.character, "female");
    assert.equal(f.manager.selected().guest.outfit, "#bb4466");
    const document = JSON.parse(JSON.stringify(f.manager.export()));
    assert.equal(f.manager.replace(document).ok, true);
    assert.deepEqual(f.manager.export(), document);
    const guests = f.root.children.filter(
      (root) => root.name === "skinned-guest"
    );
    assert.equal(guests.length, 2);
    for (const guest of guests)
      assert.equal(guest.getObjectByName("dress").visible, true);
    const bad = structuredClone(document);
    bad.items.find((item) => item.kind === "guest").guest.character = "invalid";
    assert.equal(f.manager.replace(bad).ok, false);
    assert.deepEqual(f.manager.export(), document);
  } finally {
    f.manager.dispose();
  }
});

test("vertical translation places flowers on a table and preserves height through duplication and reload", () => {
  const f = fixture();
  const g = fixture();
  try {
    const table = f.snapshot().items[0];
    assert.equal(f.manager.add("flowers").ok, true);
    const flower = f.manager.selected();
    assert.equal(f.manager.transform(flower.x, flower.z, 0, 0.8).ok, true);
    assert.equal(f.manager.transform(table.x, table.z, 0, 0.8).ok, true);
    const placed = f.manager.export();
    const root = f.root.children.find(
      (object) => object.userData.designId === flower.id
    );
    const floor = getVenue("capitoline-courtyard").capture.walk.floorHeight;
    assert.ok(Math.abs(root.position.y - floor - 0.8) < 1e-8);
    // Lowering into the tabletop is blocked without changing the accepted layout.
    assert.equal(f.manager.transform(table.x, table.z, 0, 0.4).ok, false);
    assert.deepEqual(f.manager.export(), placed);
    assert.equal(f.manager.transform(table.x, table.z, 0, -0.1).ok, false);
    assert.equal(f.manager.transform(table.x, table.z, 0, NaN).ok, false);
    assert.equal(
      g.manager.replace(JSON.parse(JSON.stringify(placed))).ok,
      true
    );
    assert.deepEqual(g.manager.export(), placed);
    assert.equal(f.manager.duplicate().ok, true);
    assert.equal(f.manager.selected().y, 0.8);
    assert.equal(f.manager.selected().kind, "flowers");
    // A second vase at the same position and height is still a collision.
    assert.equal(f.manager.transform(table.x, table.z, 0, 0.8).ok, false);
  } finally {
    f.manager.dispose();
    g.manager.dispose();
  }
});

test("layout height validation accepts older floor layouts and rejects invalid heights", () => {
  const f = fixture();
  try {
    const doc = f.manager.export();
    assert.deepEqual(parseLayout(doc, doc.venueId), doc);
    for (const y of [-1, Infinity, NaN, "1"]) {
      const invalid = structuredClone(doc);
      invalid.items[0].y = y;
      assert.throws(() => parseLayout(invalid, doc.venueId));
    }
  } finally {
    f.manager.dispose();
  }
});

test("tabletop snapping attaches flowers, follows table transforms, and reloads attachments", () => {
  const f = fixture();
  const g = fixture();
  try {
    const table = f.snapshot().items[0];
    f.manager.add("flowers");
    // Horizontal movement from floor height automatically snaps onto the surface.
    assert.equal(f.manager.transform(table.x, table.z, 0).ok, true);
    const child = f.manager.selected();
    assert.equal(child.support.tableId, table.id);
    assert.equal(child.y, 0.8);
    f.manager.select(table.id);
    assert.equal(f.manager.transform(table.x - 0.5, table.z, 0, 0.25).ok, true);
    const moved = f.snapshot().items.find((item) => item.id === child.id);
    assert.equal(moved.x, table.x - 0.5);
    assert.equal(moved.y, 1.05);
    const doc = f.manager.export();
    assert.equal(g.manager.replace(JSON.parse(JSON.stringify(doc))).ok, true);
    assert.deepEqual(g.manager.export(), doc);
    // Mutating an exported attachment must not affect the live arrangement.
    doc.items.find((item) => item.id === child.id).support.x = 100;
    assert.equal(f.manager.selected().id, table.id);
    assert.equal(
      f.manager.export().items.find((item) => item.id === child.id).support.x,
      0
    );
    // Table deletion also removes attached decorations, never leaving dangling references.
    assert.equal(f.manager.remove().ok, true);
    assert.equal(f.snapshot().items.length, 0);
  } finally {
    f.manager.dispose();
    g.manager.dispose();
  }
});

test("attached decorations avoid each other, detach vertically, and duplicate on the same table", () => {
  const f = fixture();
  try {
    const table = f.snapshot().items[0];
    f.manager.add("flowers");
    assert.equal(f.manager.transform(table.x, table.z, 0).ok, true);
    assert.equal(f.manager.duplicate().ok, true);
    assert.equal(f.manager.selected().support.tableId, table.id);
    assert.equal(f.manager.transform(table.x, table.z, 0).ok, false);
    const selected = f.manager.selected();
    assert.equal(
      f.manager.transform(selected.x, selected.z, selected.yaw, 1.2).ok,
      true
    );
    assert.equal(f.manager.selected().support, undefined);
    assert.equal(f.manager.selected().y, 1.2);
  } finally {
    f.manager.dispose();
  }
});

test("decorated table duplication remaps attachments and blocked group moves stay atomic", () => {
  const f = fixture();
  try {
    const table = f.snapshot().items[0];
    f.manager.add("flowers");
    assert.equal(f.manager.transform(table.x, table.z, 0).ok, true);
    const flower = f.manager.selected();
    f.manager.select(table.id);
    assert.equal(f.manager.duplicate().ok, true);
    const copy = f.manager.selected();
    assert.notEqual(copy.id, table.id);
    const child = f
      .snapshot()
      .items.find((item) => item.support?.tableId === copy.id);
    assert.ok(child);
    assert.notEqual(child.id, flower.id);
    assert.equal(child.x, copy.x);
    assert.equal(child.z, copy.z);
    const before = f.manager.export();
    assert.equal(f.manager.transform(100, 100, 0).ok, false);
    assert.deepEqual(f.manager.export(), before);
    assert.equal(f.manager.remove().ok, true);
    assert.equal(f.snapshot().items.length, 2);
    assert.ok(f.snapshot().items.some((item) => item.id === flower.id));
  } finally {
    f.manager.dispose();
  }
});

test("failed decorated-table duplication restores the original objects and selection", () => {
  const f = fixture();
  try {
    const table = f.snapshot().items[0];
    f.manager.add("flowers");
    assert.equal(f.manager.transform(table.x, table.z, 0).ok, true);
    f.manager.add("flowers");
    const blocker = f.manager.selected();
    assert.equal(f.manager.transform(blocker.x, blocker.z, 0, 1).ok, true);
    assert.equal(f.manager.transform(table.x, table.z + 3.4, 0, 1).ok, true);
    f.manager.select(table.id);
    const before = f.manager.export();
    assert.equal(f.manager.duplicate().ok, false);
    assert.deepEqual(f.manager.export(), before);
    assert.equal(f.manager.selected().id, table.id);
    assert.equal(f.root.children.length, before.items.length);
  } finally {
    f.manager.dispose();
  }
});

function pointer(canvas, type, x, y) {
  const event = new Event(type);
  Object.assign(event, { clientX: x, clientY: y, button: 0, pointerId: 1 });
  canvas.dispatchEvent(event);
}
test("direct object dragging is continuous, snaps on release, and cancellation restores placement", () => {
  const f = fixture();
  const previousDocument = globalThis.document;
  globalThis.document = f.canvas.ownerDocument;
  try {
    f.manager.setEnabled(true);
    const item = f.snapshot().items[0];
    f.camera.position.set(item.x, 25, item.z);
    f.camera.up.set(0, 0, -1);
    f.camera.lookAt(item.x, 0, item.z);
    f.camera.updateMatrixWorld(true);
    const screen = (x) => {
      const v = new Vector3(x, 1.6, item.z).project(f.camera);
      return [(v.x + 1) * 400, (1 - v.y) * 300];
    };
    pointer(f.canvas, "pointerdown", ...screen(item.x));
    assert.equal(f.canvas.hasPointerCapture(1), true);
    pointer(f.canvas, "pointermove", ...screen(item.x + 0.63));
    const during = f.snapshot().items[0];
    assert.ok(Math.abs(during.x - item.x) > 0.2);
    assert.ok(Math.abs(during.x * 4 - Math.round(during.x * 4)) > 0.001);
    pointer(f.canvas, "pointerup", ...screen(item.x + 0.63));
    const after = f.snapshot().items[0];
    assert.equal(after.x * 4, Math.round(after.x * 4));
    assert.equal(f.canvas.hasPointerCapture(1), false);
    assert.deepEqual(f.dragEvents, [true, false]);
    pointer(f.canvas, "pointerdown", ...screen(after.x));
    pointer(f.canvas, "pointermove", ...screen(after.x + 0.7));
    pointer(f.canvas, "pointercancel", ...screen(after.x + 0.7));
    assert.deepEqual(f.snapshot().items[0], after);
    assert.equal(f.canvas.hasPointerCapture(1), false);
  } finally {
    f.manager.dispose();
    globalThis.document = previousDocument;
  }
});

test("Rotate selects on press without turning the object; the full ring owns rotation gestures", () => {
  const f = fixture();
  const previousDocument = globalThis.document;
  globalThis.document = f.canvas.ownerDocument;
  try {
    f.manager.setEnabled(true);
    f.manager.setTransformMode("rotate");
    const item = f.snapshot().items[0];
    f.camera.position.set(item.x, 25, item.z);
    f.camera.up.set(0, 0, -1);
    f.camera.lookAt(item.x, 0, item.z);
    f.camera.updateMatrixWorld(true);
    let cameraStarts = 0;
    f.canvas.addEventListener("pointerdown", () => cameraStarts++);
    const screen = (world) => {
      const v = world.clone().project(f.camera);
      return [(v.x + 1) * 400, (1 - v.y) * 300];
    };
    pointer(
      f.canvas,
      "pointerdown",
      ...screen(new Vector3(item.x, 1.6, item.z))
    );
    assert.equal(f.snapshot().selectedId, item.id);
    pointer(f.canvas, "pointermove", 430, 315);
    pointer(f.canvas, "pointerup", 430, 315);
    assert.equal(f.snapshot().selectedId, item.id);
    assert.equal(f.snapshot().items[0].yaw, item.yaw);
    assert.deepEqual(f.dragEvents, [true, false]);
    const helper = f.scene.children.find(
      (child) => child.isTransformControlsRoot
    );
    helper.updateMatrixWorld(true);
    const gizmo = helper.children.find(
      (child) => child.isTransformControlsGizmo
    );
    const ring = gizmo.gizmo.rotate.children.find(
      (child) => child.name === "Y"
    );
    assert.equal(ring.geometry.parameters.arc, Math.PI * 2);
    assert.equal(cameraStarts, 0);
    const ringPoint = (angle) =>
      new Vector3(0.5 * Math.cos(angle), 0, 0.5 * Math.sin(angle)).applyMatrix4(
        ring.matrixWorld
      );
    pointer(f.canvas, "pointerdown", ...screen(ringPoint(0)));
    pointer(f.canvas, "pointermove", ...screen(ringPoint(0.2)));
    pointer(f.canvas, "pointerup", ...screen(ringPoint(0.2)));
    assert.ok(Math.abs(f.snapshot().items[0].yaw - item.yaw) > 0.01);
    assert.deepEqual(f.dragEvents, [true, false, true, false]);
    assert.equal(f.canvas.hasPointerCapture(1), false);
    assert.equal(cameraStarts, 0);
    pointer(f.canvas, "pointerdown", 0, 0);
    assert.equal(cameraStarts, 1);
    pointer(f.canvas, "pointerup", 0, 0);
  } finally {
    f.manager.dispose();
    globalThis.document = previousDocument;
  }
});

test("GLB sizing is per instance, persists through save/reload and duplication, and rejects blocked growth", async () => {
  const f = fixture();
  try {
    const item = {
      id: "sized-mirror",
      kind: "mirror",
      x: -1,
      z: 0,
      yaw: 0,
      dancing: false,
    };
    assert.equal(
      f.manager.replace({
        version: 1,
        venueId: "capitoline-courtyard",
        items: [item],
      }).ok,
      true
    );
    f.manager.select(item.id);
    assert.equal(f.manager.resize(1.37).ok, true);
    assert.deepEqual(f.root.children[0].scale.toArray(), [1.37, 1.37, 1.37]);
    globalThis.indexedDB = indexedDB;
    await saveLayout(f.manager.export());
    assert.equal(
      f.manager.replace(await loadLayout("capitoline-courtyard")).ok,
      true
    );
    f.manager.select(item.id);
    assert.equal(f.manager.selected().scale, 1.37);
    assert.equal(f.manager.duplicate().ok, true);
    assert.equal(f.manager.selected().scale, 1.37);
    assert.equal(f.manager.resize(0.5).ok, true);
    assert.equal(
      f.snapshot().items.find((entry) => entry.id === item.id).scale,
      1.37
    );
    assert.equal(f.manager.resize(1).ok, true);
    for (const scale of [0, NaN, 4])
      assert.equal(f.manager.resize(scale).ok, false);
    // A small model fits beside an obstacle; enlargement must be atomic.
    const edge = { ...item, x: 4.1, z: 5, scale: 0.5 };
    assert.equal(
      f.manager.replace({
        version: 1,
        venueId: "capitoline-courtyard",
        items: [edge],
      }).ok,
      true
    );
    f.manager.select(item.id);
    const before = f.manager.export();
    const beforeFootprints = f.manager.footprints();
    f.manager.previewSize(3);
    assert.deepEqual(f.root.children[0].scale.toArray(), [3, 3, 3]);
    assert.deepEqual(f.manager.export(), before);
    assert.deepEqual(f.manager.footprints(), beforeFootprints);
    const blocked = f.manager.resize(3);
    assert.equal(blocked.ok, false);
    assert.match(blocked.message, /Size kept at 50%/);
    assert.deepEqual(f.manager.export(), before);
    assert.deepEqual(f.root.children[0].scale.toArray(), [0.5, 0.5, 0.5]);
  } finally {
    f.manager.dispose();
    delete globalThis.indexedDB;
  }
});

test("procedural objects and animated guests resize, reset and preserve size through reload and duplication", () => {
  const f = fixture();
  try {
    for (const kind of ["dinner", "flowers", "arch", "guest"]) {
      const item = {
        id: `size-${kind}`,
        kind,
        x: -1,
        z: 0,
        yaw: 0,
        dancing: true,
      };
      assert.equal(
        f.manager.replace({
          version: 1,
          venueId: "capitoline-courtyard",
          items: [item],
        }).ok,
        true
      );
      f.manager.select(item.id);
      f.manager.previewSize(0.6);
      assert.deepEqual(f.root.children[0].scale.toArray(), [0.6, 0.6, 0.6]);
      assert.equal(f.manager.resize(0.5).ok, true);
      f.manager.update(0.1);
      assert.deepEqual(f.root.children[0].scale.toArray(), [0.5, 0.5, 0.5]);
      const saved = JSON.parse(JSON.stringify(f.manager.export()));
      assert.equal(f.manager.replace(saved).ok, true);
      f.manager.select(item.id);
      assert.equal(f.manager.selected().scale, 0.5);
      assert.equal(f.manager.duplicate().ok, true);
      assert.equal(f.manager.selected().scale, 0.5);
      assert.equal(f.manager.resize(1).ok, true);
      assert.equal(
        f.snapshot().items.find((entry) => entry.id === item.id).scale,
        0.5
      );
    }
  } finally {
    f.manager.dispose();
  }
});

test("table resize previews attached decorations, restores blocked changes, and saves valid group placement", () => {
  const f = fixture();
  try {
    const table = f.snapshot().items[0];
    f.manager.add("flowers");
    assert.equal(f.manager.transform(table.x + 1, table.z, 0).ok, true);
    const flower = f.manager.selected();
    f.manager.select(table.id);
    const before = f.manager.export();
    const childRoot = f.root.children.find(
      (root) => root.userData.designId === flower.id
    );
    f.manager.previewSize(0.1);
    assert.ok(Math.abs(childRoot.position.y - 0.93) < 1e-8);
    assert.deepEqual(f.manager.export(), before);
    assert.equal(f.manager.resize(0.1).ok, false);
    assert.ok(Math.abs(childRoot.position.y - 1.65) < 1e-8);
    assert.equal(f.manager.resize(0.75).ok, true);
    const moved = f.snapshot().items.find((entry) => entry.id === flower.id);
    assert.equal(moved.x, table.x + 0.75);
    assert.ok(Math.abs(moved.y - 0.6) < 1e-8);
    assert.equal(moved.scale ?? 1, 1);
    const saved = f.manager.export();
    assert.equal(f.manager.replace(saved).ok, true);
    assert.deepEqual(f.manager.export(), saved);
  } finally {
    f.manager.dispose();
  }
});

test("flower arrangement rendered bounds follow size previews and committed sizes across frames", () => {
  const f = fixture();
  try {
    const item = {
      id: "rendered-flowers",
      kind: "flowers",
      x: -1,
      z: 0,
      yaw: 0,
      dancing: false,
    };
    assert.equal(
      f.manager.replace({
        version: 1,
        venueId: "capitoline-courtyard",
        items: [item],
      }).ok,
      true
    );
    f.manager.select(item.id);
    const root = f.root.children[0];
    const size = () => new Box3().setFromObject(root).getSize(new Vector3());
    const original = size();
    for (const scale of [0.1, 0.5, 2, 3]) {
      f.manager.previewSize(scale);
      for (let frame = 0; frame < 3; frame++) {
        f.manager.update(1 / 60);
        f.scene.updateMatrixWorld(true);
      }
      const preview = size();
      for (const axis of ["x", "y", "z"])
        assert.ok(Math.abs(preview[axis] - original[axis] * scale) < 1e-6);
      assert.equal(f.manager.selected().scale, undefined);
    }
    assert.equal(f.manager.resize(0.5).ok, true);
    f.manager.update(1 / 60);
    assert.ok(Math.abs(size().y - original.y * 0.5) < 1e-6);
  } finally {
    f.manager.dispose();
  }
});

test("new male and female characters stay still until dancing is explicitly started", () => {
  const f = fixture();
  try {
    for (const character of ["male", "female"]) {
      assert.equal(f.manager.add("guest", undefined, { character }).ok, true);
      const guest = f.manager.selected();
      assert.equal(guest.dancing, false);
      assert.equal(guest.guest.character, character);
      const root = f.root.children.find(
        (entry) => entry.userData.designId === guest.id
      );
      const body = root.getObjectByName("body");
      const before = body.position.y;
      f.manager.update(0.2);
      assert.equal(body.position.y, before);
      f.manager.select(null);
      f.manager.select(guest.id);
      f.manager.update(0.2);
      assert.equal(body.position.y, before);
      assert.equal(f.manager.toggleDance().ok, true);
      f.manager.update(0.2);
      assert.notEqual(body.position.y, before);
      assert.equal(f.manager.selected().dancing, true);
      assert.equal(f.manager.toggleDance().ok, true);
      const paused = body.position.y;
      f.manager.update(0.2);
      assert.equal(body.position.y, paused);
      assert.equal(f.manager.selected().dancing, false);
    }
  } finally {
    f.manager.dispose();
  }
});

test("offscreen dancers skip animation and resume without a catch-up jump or changing saved state", () => {
  const f = fixture();
  const reference = createDesignObject(
    "guest",
    getVenue("capitoline-courtyard").capture.dinner
  );
  try {
    const guest = {
      id: "offscreen-guest",
      kind: "guest",
      x: -1,
      z: 0,
      yaw: 0,
      dancing: true,
    };
    assert.equal(
      f.manager.replace({
        version: 1,
        venueId: "capitoline-courtyard",
        items: [guest],
      }).ok,
      true
    );
    f.manager.select(guest.id);
    const root = f.root.children[0];
    const body = root.getObjectByName("body");
    f.manager.update(0.1);
    reference.update(0.1, true);
    const pose = body.position.y;
    const document = f.manager.export();
    f.camera.lookAt(0, 10, 50);
    for (let frame = 0; frame < 120; frame++) f.manager.update(1 / 60);
    assert.equal(root.visible, false);
    assert.equal(body.position.y, pose);
    assert.deepEqual(f.manager.export(), document);
    assert.equal(f.manager.selected().id, guest.id);
    f.camera.lookAt(0, 0, 0);
    f.manager.update(0.01);
    reference.update(0.01, true);
    assert.equal(root.visible, true);
    assert.ok(
      Math.abs(
        body.position.y - reference.root.getObjectByName("body").position.y
      ) < 1e-8
    );
  } finally {
    reference.dispose();
    f.manager.dispose();
  }
});
