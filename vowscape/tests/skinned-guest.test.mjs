import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { createSkinnedGuest } from "../lib/viewer/skinned-guest.ts";
import { parseLayout } from "../lib/viewer/design-schema.ts";

function meshes(guest) {
  return guest.root.children.filter((child) => child.isSkinnedMesh);
}

test("weighted skin is normalized and bone animation actually deforms vertices", () => {
  const guest = createSkinnedGuest();
  try {
    const arm = meshes(guest)[2];
    const weights = arm.geometry.getAttribute("skinWeight");
    let blended = false;
    for (let i = 0; i < weights.count; i++) {
      assert.ok(Math.abs(weights.getX(i) + weights.getY(i) - 1) < 1e-6);
      blended ||= weights.getX(i) > 0 && weights.getY(i) > 0;
    }
    assert.ok(blended, "there must be vertices influenced by multiple bones");
    guest.update(0, false);
    const before = arm.getVertexPosition(45, new Vector3()).clone();
    guest.update(0.4, true);
    const after = arm.getVertexPosition(45, new Vector3());
    assert.ok(after.distanceTo(before) > 0.01);
    guest.update(0.4, false);
    assert.ok(
      arm.getVertexPosition(45, new Vector3()).distanceTo(after) < 1e-6
    );
  } finally {
    guest.dispose();
  }
});

test("guests own independent bones, materials, and playback; deleting one keeps the other usable", () => {
  const a = createSkinnedGuest(),
    b = createSkinnedGuest();
  try {
    const aArm = a.root.getObjectByName("leftArm"),
      bArm = b.root.getObjectByName("leftArm");
    a.configure({ outfit: "#ff0000", speed: 2 });
    a.update(0.4, true);
    b.update(0, false);
    assert.notDeepEqual(aArm.quaternion.toArray(), bArm.quaternion.toArray());
    assert.notEqual(
      meshes(a)[0].material.color.getHex(),
      meshes(b)[0].material.color.getHex()
    );
    assert.notEqual(meshes(a)[0].skeleton, meshes(b)[0].skeleton);
    a.dispose();
    b.update(0.2, true);
    assert.ok(b.root.getObjectByName("body").position.y > 0.82);
  } finally {
    a.dispose();
    b.dispose();
  }
});

test("idle crossfade finishes and skeleton follows a translated and rotated guest", () => {
  const guest = createSkinnedGuest();
  try {
    guest.root.position.set(3, 0.5, -2);
    guest.root.rotation.y = 0.7;
    guest.configure({ motion: "idle", skeleton: true });
    guest.update(0.5, true);
    assert.equal(guest.root.getObjectByName("body").position.y, 0.82);
    const helper = guest.root.children.find((child) => child.isSkeletonHelper);
    guest.root.updateMatrixWorld(true);
    assert.ok(helper.visible);
    const point = new Vector3()
      .fromBufferAttribute(helper.geometry.getAttribute("position"), 0)
      .applyMatrix4(helper.matrixWorld);
    assert.ok(
      point.distanceTo(
        helper.bones
          .find((bone) => bone.parent?.isBone)
          .getWorldPosition(new Vector3())
      ) < 1e-6
    );
  } finally {
    guest.dispose();
  }
});

test("old layouts still load; animation settings round trip and invalid values are rejected", () => {
  const item = {
    id: "guest",
    kind: "guest",
    x: 0,
    z: 0,
    yaw: 0,
    dancing: false,
  };
  const doc = { version: 1, venueId: "test", items: [item] };
  assert.deepEqual(parseLayout(doc, "test"), doc);
  item.guest = {
    motion: "idle",
    speed: 1.5,
    outfit: "#aa3344",
    skeleton: true,
  };
  assert.deepEqual(parseLayout(doc, "test"), doc);
  for (const bad of [
    { speed: -1 },
    { speed: null },
    { motion: "walk" },
    { outfit: "url(x)" },
    { skeleton: 1 },
  ]) {
    assert.throws(
      () => parseLayout({ ...doc, items: [{ ...item, guest: bad }] }, "test"),
      /Invalid guest/
    );
  }
});

test("female appearance shares the rig and controls, and its weighted dress deforms", () => {
  const guest = createSkinnedGuest();
  try {
    guest.configure({
      character: "female",
      motion: "dance",
      speed: 1.5,
      outfit: "#bb4466",
      skeleton: true,
    });
    const dress = guest.root.getObjectByName("dress");
    assert.ok(dress.isSkinnedMesh && dress.visible);
    assert.equal(guest.root.getObjectByName("shirt").visible, false);
    const hair = guest.root.getObjectByName("long-hair");
    assert.ok(hair.visible && hair.children.length === 3);
    assert.equal(dress.material.color.getHexString(), "bb4466");
    const weights = dress.geometry.getAttribute("skinWeight");
    let blended = false;
    for (let i = 0; i < weights.count; i++) {
      const sum =
        weights.getX(i) + weights.getY(i) + weights.getZ(i) + weights.getW(i);
      assert.ok(Math.abs(sum - 1) < 1e-6);
      blended ||= weights.getZ(i) > 0;
    }
    assert.ok(blended, "skirt blends the hips and both thighs");
    guest.update(0, false);
    const before = dress.getVertexPosition(0, new Vector3()).clone();
    guest.update(0.2, true);
    const after = dress.getVertexPosition(0, new Vector3()).clone();
    assert.ok(after.distanceTo(before) > 0.001);
    guest.update(0.2, false);
    assert.ok(
      dress.getVertexPosition(0, new Vector3()).distanceTo(after) < 1e-6
    );
    guest.configure({ character: "female", motion: "idle", skeleton: true });
    guest.update(0.5, true);
    assert.equal(guest.root.getObjectByName("body").position.y, 0.82);
    guest.configure({ character: "male" });
    assert.equal(dress.visible, false);
    assert.equal(hair.visible, false);
    assert.equal(guest.root.getObjectByName("shirt").visible, true);
  } finally {
    guest.dispose();
  }
});
