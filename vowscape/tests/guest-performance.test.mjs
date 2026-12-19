import test from "node:test";
import assert from "node:assert/strict";
import { Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from "three";
import { createSkinnedGuest } from "../lib/viewer/skinned-guest.ts";
const skinned = (guest) =>
  guest.root.children.filter((child) => child.isSkinnedMesh);
function view(camera) {
  camera.updateMatrixWorld(true);
  return new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse
    )
  );
}

test("paused guests do no mixer, recursive matrix or vertex-bounds work; playing uses cached culling spheres", () => {
  const guest = createSkinnedGuest();
  try {
    let boundsCalls = 0,
      matrixCalls = 0;
    const originalUpdate = guest.root.updateMatrixWorld;
    guest.root.updateMatrixWorld = function (...args) {
      matrixCalls++;
      return originalUpdate.apply(this, args);
    };
    for (const mesh of skinned(guest)) {
      for (const name of ["computeBoundingBox", "computeBoundingSphere"]) {
        const original = mesh[name];
        mesh[name] = function (...args) {
          boundsCalls++;
          return original.apply(this, args);
        };
      }
    }
    const arm = guest.root.getObjectByName("leftArm");
    const before = arm.quaternion.toArray();
    for (let frame = 0; frame < 120; frame++) guest.update(1 / 60, false);
    assert.deepEqual(arm.quaternion.toArray(), before);
    assert.equal(matrixCalls, 0);
    assert.equal(boundsCalls, 0);
    for (let frame = 0; frame < 60; frame++) guest.update(1 / 60, true);
    assert.notDeepEqual(arm.quaternion.toArray(), before);
    assert.equal(boundsCalls, 0);
    assert.ok(
      skinned(guest).every((mesh) => mesh.frustumCulled && mesh.boundingSphere)
    );
  } finally {
    guest.dispose();
  }
});

test("culling envelopes contain both character meshes through idle, dance and crossfade poses", () => {
  const guest = createSkinnedGuest();
  const point = new Vector3();
  const allMeshes = [];
  guest.root.traverse((node) => {
    if (node.isMesh) allMeshes.push(node);
  });
  try {
    for (const character of ["male", "female"]) {
      for (const motion of ["idle", "dance"]) {
        guest.configure({ character, motion, speed: 2 });
        for (let frame = 0; frame < 100; frame++) {
          guest.update(0.02, true);
          for (const mesh of allMeshes) {
            const sphere = skinned(guest)[0].boundingSphere;
            let maxDistance = 0;
            for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
              mesh.getVertexPosition(i, point).applyMatrix4(mesh.matrixWorld);
              maxDistance = Math.max(
                maxDistance,
                sphere.center.distanceTo(point)
              );
            }
            assert.ok(
              maxDistance <= sphere.radius,
              `${character} ${motion}: ${maxDistance}`
            );
          }
        }
      }
    }
  } finally {
    guest.dispose();
  }
});

test("visibility follows camera, position, rotation and size, retaining characters that cross screen edges", () => {
  const guest = createSkinnedGuest();
  const camera = new PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 1, 6);
  camera.lookAt(0, 1, 0);
  const frustum = view(camera);
  try {
    assert.equal(guest.updateVisibility(frustum), true);
    guest.root.position.x = 20;
    assert.equal(guest.updateVisibility(frustum), false);
    assert.equal(guest.root.visible, false);
    guest.root.position.set(0, 0, 0);
    assert.equal(guest.updateVisibility(frustum), true);
    // Find a center outside the frustum with an animation envelope crossing its edge.
    guest.root.position.x = 3.5;
    guest.root.updateMatrixWorld(true);
    const sphere = new Sphere(new Vector3(0, 0.85, 0), 1.6).applyMatrix4(
      guest.root.matrixWorld
    );
    assert.equal(frustum.containsPoint(sphere.center), false);
    assert.equal(guest.updateVisibility(frustum), true);
    guest.root.position.x = 5;
    guest.root.scale.setScalar(0.1);
    assert.equal(guest.updateVisibility(frustum), false);
    guest.root.scale.setScalar(3);
    guest.root.rotation.y = 1.2;
    assert.equal(guest.updateVisibility(frustum), true);
    camera.lookAt(0, 1, 15);
    assert.equal(guest.updateVisibility(view(camera)), false);
  } finally {
    guest.dispose();
  }
});
