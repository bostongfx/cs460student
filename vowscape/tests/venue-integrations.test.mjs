import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { Scene, Group, PerspectiveCamera, Vector3 } from "three";
import { venues, getVenue } from "../lib/venues.ts";
import { createDesignManager } from "../lib/viewer/design-manager.ts";
import { canPlace, itemFootprints } from "../lib/viewer/design-placement.ts";
import {
  validateWalkConfig,
  canStand,
  enterWalk,
} from "../lib/viewer/walk-controls.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";

class Canvas extends EventTarget {
  style = {};
  ownerDocument = { pointerLockElement: null };
  getBoundingClientRect() {
    return { left: 0, top: 0, width: 800, height: 600 };
  }
}
const configured = venues.filter((venue) => venue.capture);

test("all six captured venues have genuine previews, local provenance and complete editor configurations", async () => {
  assert.equal(configured.length, 6);
  for (const venue of configured) {
    const c = venue.capture;
    assert.ok(
      c.dinner && c.walk,
      `${venue.id}: editing and walking must be available`
    );
    assert.ok(venue.image?.startsWith("/venue-previews/"));
    assert.ok(c.assetPath.startsWith("/captures/"));
    assert.ok(
      (await stat(new URL(`../public${venue.image}`, import.meta.url))).size >
        10_000
    );
    const license = await readFile(
      new URL(`../public${c.permissionRecord}`, import.meta.url),
      "utf8"
    );
    assert.ok(license.includes(venue.source));
    assert.equal(venue.verification.download, "local-file-verified");
    validateWalkConfig(c.walk);
    const table = {
      id: "table",
      kind: "dinner",
      x: c.dinner.center[0],
      z: c.dinner.center[1],
      yaw: 0,
      dancing: false,
    };
    const spawn = {
      minX: c.walk.start[0] - 0.35,
      maxX: c.walk.start[0] + 0.35,
      minZ: c.walk.start[1] - 0.35,
      maxZ: c.walk.start[1] + 0.35,
    };
    assert.equal(
      canPlace(table, [table], c.dinner, c.walk.bounds, [
        ...c.walk.obstacles,
        spawn,
      ]),
      true,
      `${venue.id}: preset must fit`
    );
    assert.equal(
      canStand(
        {
          ...c.walk,
          obstacles: [...c.walk.obstacles, ...itemFootprints(table, c.dinner)],
        },
        ...c.walk.start
      ),
      true,
      `${venue.id}: spawn must be clear`
    );
  }
  assert.equal(
    getVenue("scene-b82db830").name,
    "London Museum of Natural History"
  );
  assert.equal(getVenue("church-ruin").capture.license, "CC BY-NC-SA 4.0");
});

for (const venue of configured) {
  test(`${venue.id}: shared selection, rotation, sizing, character controls and layout reload remain available`, () => {
    const c = venue.capture;
    const scene = new Scene(),
      root = new Group(),
      camera = new PerspectiveCamera();
    scene.add(root);
    let snapshot;
    const manager = createDesignManager({
      scene,
      root,
      camera,
      canvas: new Canvas(),
      venueId: venue.id,
      initialLayout: c.initialLayout ?? "dinner",
      dinner: c.dinner,
      floor: c.walk.floorHeight,
      area: c.walk.bounds,
      obstacles: c.walk.obstacles,
      onChange: (value) => {
        snapshot = value;
      },
      onFootprints() {},
      onDrag() {},
      onNotice() {},
    });
    try {
      manager.setEnabled(true);
      const startsEmpty = c.initialLayout === "empty";
      assert.equal(snapshot.items.length, startsEmpty ? 0 : 1);
      if (startsEmpty) {
        assert.equal(root.children.length, 0);
        assert.equal(snapshot.selectedId, null);
        assert.equal(manager.add("dinner").ok, true);
      }
      const table = snapshot.items[0];
      for (const character of ["male", "female"]) {
        assert.equal(manager.add("guest", undefined, { character }).ok, true);
        assert.equal(manager.selected().dancing, false);
        assert.equal(manager.selected().guest.character, character);
        manager.setTransformMode("rotate");
        manager.setTransformMode("translate");
        assert.equal(manager.resize(0.5).ok, true);
        const selected = manager.selected();
        assert.equal(
          manager.transform(selected.x, selected.z, 0.2, selected.y).ok,
          true
        );
        assert.equal(manager.toggleDance().ok, true);
        assert.equal(manager.selected().dancing, true);
        assert.equal(manager.toggleDance().ok, true);
        const originalId = manager.selected().id;
        assert.equal(manager.duplicate().ok, true);
        assert.equal(manager.remove().ok, true);
        manager.select(originalId);
        assert.equal(manager.remove().ok, true);
      }
      assert.equal(manager.add("flowers").ok, true);
      assert.equal(manager.transform(table.x, table.z, 0).ok, true);
      assert.equal(manager.selected().support.tableId, table.id);
      assert.equal(manager.resize(0.5).ok, true);
      const document = manager.export();
      assert.equal(
        manager.replace(JSON.parse(JSON.stringify(document))).ok,
        true
      );
      assert.deepEqual(manager.export(), document);
      if (startsEmpty) {
        assert.equal(manager.restore().ok, true);
        assert.equal(snapshot.items.length, 0);
        assert.equal(root.children.length, 0);
        assert.equal(manager.replace(document).ok, true);
        assert.deepEqual(manager.export(), document);
        const emptySaved = { ...document, items: [] };
        assert.equal(manager.replace(emptySaved).ok, true);
        assert.deepEqual(manager.export(), emptySaved);
      }
      assert.throws(
        () => parseLayout(document, "another-venue"),
        /different environment/
      );
    } finally {
      manager.dispose();
    }
  });
}

test("entering a different venue's bounded walk faces its configured target after relocation", () => {
  const config = getVenue("henrykow").capture.walk;
  const camera = new PerspectiveCamera();
  camera.position.set(1000, 1000, 1000);
  enterWalk(camera, config);
  const direction = camera.getWorldDirection(new Vector3());
  assert.deepEqual(camera.position.toArray(), [
    config.start[0],
    config.floorHeight + config.eyeHeight,
    config.start[1],
  ]);
  const dx = config.lookAt[0] - config.start[0],
    dz = config.lookAt[1] - config.start[1];
  assert.ok(direction.x * dx + direction.z * dz > 0);
});
