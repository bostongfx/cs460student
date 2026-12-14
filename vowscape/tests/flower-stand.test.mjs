import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const {
  Box3,
  BoxGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} = require("three");
const { GLTFLoader } = require("three/addons/loaders/GLTFLoader.js");
import { createFlowerStand } from "../lib/viewer/flower-stand.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";

test("flower stand loads at floor height, preserves placement, and releases resources", async () => {
  const original = GLTFLoader.prototype.loadAsync;
  const model = new Group();
  const geometry = new BoxGeometry(0.68, 1, 0.37);
  const material = new MeshStandardMaterial();
  model.add(new Mesh(geometry, material));
  let releases = 0;
  geometry.addEventListener("dispose", () => releases++);
  GLTFLoader.prototype.loadAsync = async (url) => {
    assert.equal(url, "/VerticalFlowerStand.glb");
    return { scene: model };
  };
  let stand;
  try {
    let ready = false;
    stand = createFlowerStand({
      onReady: () => {
        ready = true;
      },
    });
    stand.root.position.set(3, 2, 4);
    await new Promise(setImmediate);
    assert.equal(ready, true);
    const bounds = new Box3().setFromObject(stand.root);
    assert.ok(Math.abs(bounds.min.y - 2) < 1e-6);
    assert.ok(Math.abs(bounds.getSize(new Vector3()).y - 1.8) < 1e-6);
    assert.ok(Math.abs(bounds.getCenter(new Vector3()).x - 3) < 1e-6);
    stand.dispose();
    stand.dispose();
    assert.equal(releases, 1);
    assert.equal(stand.root.children.length, 0);
  } finally {
    stand?.dispose();
    GLTFLoader.prototype.loadAsync = original;
  }
});

test("removing a stand during loading releases its eventual model", async () => {
  const original = GLTFLoader.prototype.loadAsync;
  let finish;
  GLTFLoader.prototype.loadAsync = () =>
    new Promise((resolve) => {
      finish = resolve;
    });
  try {
    const stand = createFlowerStand();
    stand.dispose();
    const geometry = new BoxGeometry();
    let released = false;
    geometry.addEventListener("dispose", () => {
      released = true;
    });
    const scene = new Group();
    scene.add(new Mesh(geometry, new MeshStandardMaterial()));
    finish({ scene });
    await new Promise(setImmediate);
    assert.equal(released, true);
    assert.equal(stand.root.children.length, 0);
  } finally {
    GLTFLoader.prototype.loadAsync = original;
  }
});

test("saved layouts accept the imported stand type", () => {
  const doc = {
    version: 1,
    venueId: "test",
    items: [
      {
        id: "stand",
        kind: "flower-stand",
        x: 1,
        z: 2,
        yaw: 0.5,
        dancing: false,
      },
    ],
  };
  assert.deepEqual(parseLayout(doc, "test"), doc);
});

test("new imported objects load their own assets, fit collision bounds, and survive layout round trips", async () => {
  const { createImportedObject } =
    await import("../lib/viewer/flower-stand.ts");
  const { IMPORTED_MODELS } = await import("../lib/viewer/imported-models.ts");
  const { localFootprints } = await import("../lib/viewer/design-placement.ts");
  const original = GLTFLoader.prototype.loadAsync;
  const dimensions = {
    "flower-vase": [0.680746, 1.00143, 0.67547],
    "white-flower-vase": [0.935298, 0.99991, 0.86018],
    mirror: [0.542511, 0.990645, 0.080558],
  };
  try {
    for (const [kind, size] of Object.entries(dimensions)) {
      const config = IMPORTED_MODELS[kind];
      GLTFLoader.prototype.loadAsync = async (url) => {
        assert.equal(url, config.url);
        const scene = new Group();
        scene.add(
          new Mesh(new BoxGeometry(...size), new MeshStandardMaterial())
        );
        return { scene };
      };
      let ready = false;
      const object = createImportedObject(kind, {
        onReady: () => {
          ready = true;
        },
      });
      try {
        await new Promise(setImmediate);
        assert.equal(ready, true);
        const bounds = new Box3().setFromObject(object.root);
        const [footprint] = localFootprints(kind, {});
        assert.ok(
          bounds.min.x >= footprint.minX && bounds.max.x <= footprint.maxX
        );
        assert.ok(
          bounds.min.z >= footprint.minZ && bounds.max.z <= footprint.maxZ
        );
        assert.ok(Math.abs(bounds.min.y) < 1e-6);
        assert.ok(
          Math.abs(bounds.getSize(new Vector3()).y - config.height) < 1e-6
        );
        const doc = {
          version: 1,
          venueId: "test",
          items: [{ id: kind, kind, x: 0, z: 0, yaw: 1, dancing: false }],
        };
        assert.deepEqual(
          parseLayout(JSON.parse(JSON.stringify(doc)), "test"),
          doc
        );
      } finally {
        object.dispose();
      }
    }
  } finally {
    GLTFLoader.prototype.loadAsync = original;
  }
});
