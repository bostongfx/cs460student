import * as THREE from "three";

export type GuestSettings = {
  character?: "male" | "female";
  motion?: "idle" | "dance";
  speed?: number;
  outfit?: string;
  skeleton?: boolean;
};

/** Original weighted character and clips; no external model or animation assets. */
export function createSkinnedGuest() {
  const root = new THREE.Group();
  root.name = "skinned-guest";
  const bones: THREE.Bone[] = [];
  function bone(name: string, parent: THREE.Object3D, x: number, y: number) {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(x, y, 0);
    parent.add(b);
    bones.push(b);
    return b;
  }
  const hips = bone("body", root, 0, 0.82);
  const spine = bone("spine", hips, 0, 0.24);
  const chest = bone("chest", spine, 0, 0.25);
  const head = bone("head", chest, 0, 0.28);
  const limbs = [-1, 1].map((side) => {
    const prefix = side < 0 ? "left" : "right";
    const shoulder = bone(`${prefix}Arm`, chest, side * 0.25, 0.02);
    const elbow = bone(`${prefix}Elbow`, shoulder, 0, -0.3);
    const hand = bone(`${prefix}Hand`, elbow, 0, -0.3);
    const thigh = bone(`${prefix}Thigh`, hips, side * 0.105, 0);
    const knee = bone(`${prefix}Knee`, thigh, 0, -0.36);
    const ankle = bone(`${prefix}Ankle`, knee, 0, -0.36);
    return { shoulder, elbow, hand, thigh, knee, ankle };
  });
  root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  const outfit = new THREE.MeshStandardMaterial({
    color: "#6f875d",
    roughness: 0.85,
  });
  const skin = new THREE.MeshStandardMaterial({
    color: "#c58f70",
    roughness: 0.85,
  });
  const trousers = new THREE.MeshStandardMaterial({
    color: "#363c47",
    roughness: 0.9,
  });
  const shoes = new THREE.MeshStandardMaterial({
    color: "#302923",
    roughness: 0.8,
  });
  const meshes: THREE.SkinnedMesh[] = [];
  // Guest-local envelope for both clips and their blends. The longest arm chain
  // reaches < 1.5 m from the hips, including skin and the 3 cm dance bounce.
  // A fixed sphere avoids skinning every vertex just to calculate culling bounds.
  const animationBounds = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.6);
  const worldBounds = new THREE.Sphere();
  // Geometry is authored in bind space. Each ring blends between adjacent bones,
  // so elbow/knee motion deforms the surface instead of moving rigid primitives.
  function weighted(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    chain: THREE.Bone[]
  ) {
    const points = chain.map((b) => b.getWorldPosition(new THREE.Vector3()));
    const indices: number[] = [],
      weights: number[] = [];
    const positions = geometry.getAttribute("position");
    const vertex = new THREE.Vector3();
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i);
      let segment = 0,
        t = 0;
      if (chain.length > 1) {
        const start = points[0]!.y,
          end = points.at(-1)!.y;
        const u =
          THREE.MathUtils.clamp((vertex.y - start) / (end - start), 0, 1) *
          (chain.length - 1);
        segment = Math.min(Math.floor(u), chain.length - 2);
        t = u - segment;
      }
      indices.push(
        bones.indexOf(chain[segment]!),
        bones.indexOf(chain[Math.min(segment + 1, chain.length - 1)]!),
        0,
        0
      );
      weights.push(1 - t, t, 0, 0);
    }
    geometry.setAttribute(
      "skinIndex",
      new THREE.Uint16BufferAttribute(indices, 4)
    );
    geometry.setAttribute(
      "skinWeight",
      new THREE.Float32BufferAttribute(weights, 4)
    );
    const mesh = new THREE.SkinnedMesh(geometry, material);
    mesh.bind(skeleton, new THREE.Matrix4());
    mesh.boundingSphere = animationBounds.clone();
    mesh.frustumCulled = true;
    root.add(mesh);
    meshes.push(mesh);
    return mesh;
  }
  function tube(chain: THREE.Bone[], radius: number, material: THREE.Material) {
    const a = chain[0]!.getWorldPosition(new THREE.Vector3());
    const b = chain.at(-1)!.getWorldPosition(new THREE.Vector3());
    const geometry = new THREE.CylinderGeometry(
      radius * 0.88,
      radius,
      a.distanceTo(b),
      10,
      16
    );
    geometry.translate(a.x, (a.y + b.y) / 2, 0);
    return weighted(geometry, material, chain);
  }
  const shirt = tube([hips, spine, chest], 0.19, outfit);
  shirt.name = "shirt";
  const arms: THREE.SkinnedMesh[] = [],
    legs: THREE.SkinnedMesh[] = [];
  const headGeometry = new THREE.SphereGeometry(0.16, 16, 12);
  headGeometry.translate(0, 1.62, 0);
  weighted(headGeometry, skin, [head]);
  for (const limb of limbs) {
    arms.push(tube([limb.shoulder, limb.elbow, limb.hand], 0.055, outfit));
    legs.push(tube([limb.thigh, limb.knee, limb.ankle], 0.075, trousers));
    const handGeometry = new THREE.SphereGeometry(0.065, 10, 8);
    const handPosition = limb.hand.getWorldPosition(new THREE.Vector3());
    handGeometry.translate(handPosition.x, handPosition.y - 0.02, 0);
    weighted(handGeometry, skin, [limb.hand]);
    const foot = new THREE.BoxGeometry(0.15, 0.1, 0.25);
    foot.translate(
      limb.ankle.getWorldPosition(new THREE.Vector3()).x,
      0.05,
      0.04
    );
    weighted(foot, shoes, [limb.ankle]);
  }
  // A continuous sleeveless dress, fitted at the waist with a flared skirt.
  // Upper vertices use the torso rig; the hem follows hips and both thighs.
  const dressGeometry = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.34, 0.38),
      new THREE.Vector2(0.32, 0.48),
      new THREE.Vector2(0.29, 0.6),
      new THREE.Vector2(0.24, 0.73),
      new THREE.Vector2(0.19, 0.85),
      new THREE.Vector2(0.155, 1.02),
      new THREE.Vector2(0.17, 1.14),
      new THREE.Vector2(0.19, 1.25),
      new THREE.Vector2(0.145, 1.32),
    ],
    24
  );
  const dress = weighted(dressGeometry, outfit, [hips, spine, chest]);
  dress.name = "dress";
  const dressPositions = dressGeometry.getAttribute("position");
  const dressIndices = dressGeometry.getAttribute("skinIndex");
  const dressWeights = dressGeometry.getAttribute("skinWeight");
  for (let i = 0; i < dressPositions.count; i++) {
    const y = dressPositions.getY(i);
    if (y >= 0.82) continue;
    const legInfluence = THREE.MathUtils.clamp((0.82 - y) / 0.44, 0, 1) * 0.45;
    const right = THREE.MathUtils.clamp(
      (dressPositions.getX(i) / 0.34 + 1) / 2,
      0,
      1
    );
    dressIndices.setXYZW(
      i,
      bones.indexOf(hips),
      bones.indexOf(limbs[0]!.thigh),
      bones.indexOf(limbs[1]!.thigh),
      0
    );
    dressWeights.setXYZW(
      i,
      1 - legInfluence,
      legInfluence * (1 - right),
      legInfluence * right,
      0
    );
  }
  dress.visible = false;
  // Eyes and hair are attached to the head bone and follow its animation.
  const details: THREE.Mesh[] = [];
  for (const x of [-0.055, 0.055]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), shoes);
    eye.position.set(x, 0.05, 0.144);
    head.add(eye);
    details.push(eye);
  }
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.164, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    shoes
  );
  hair.position.y = 0.03;
  head.add(hair);
  details.push(hair);
  const longHair = new THREE.Group();
  longHair.name = "long-hair";
  head.add(longHair);
  const backHair = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.15, 0.27, 6, 12),
    shoes
  );
  backHair.position.set(0, -0.13, -0.095);
  backHair.scale.z = 0.65;
  longHair.add(backHair);
  details.push(backHair);
  for (const side of [-1, 1]) {
    const lock = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.045, 0.29, 4, 8),
      shoes
    );
    lock.position.set(side * 0.14, -0.12, 0.015);
    longHair.add(lock);
    details.push(lock);
  }
  longHair.visible = false;
  const helper = new THREE.SkeletonHelper(root);
  helper.visible = false;
  const helperMaterials = Array.isArray(helper.material)
    ? helper.material
    : [helper.material];
  helperMaterials.forEach((material) => {
    material.depthTest = false;
    material.depthWrite = false;
  });
  helper.renderOrder = 10;
  // Use guest-local helper vertices; detach its default matrixWorld alias.
  root.add(helper);
  helper.matrix = new THREE.Matrix4();
  helper.matrixAutoUpdate = false;

  const times = [0, 0.4, 0.8, 1.2, 1.6];
  function rotation(name: string, axis: "x" | "y" | "z", values: number[]) {
    const vector = new THREE.Vector3(
      axis === "x" ? 1 : 0,
      axis === "y" ? 1 : 0,
      axis === "z" ? 1 : 0
    );
    const quaternions = values.flatMap((angle) =>
      new THREE.Quaternion().setFromAxisAngle(vector, angle).toArray()
    );
    return new THREE.QuaternionKeyframeTrack(
      `${name}.quaternion`,
      times,
      quaternions
    );
  }
  const idle = new THREE.AnimationClip("idle", 1.6, [
    rotation("spine", "z", [-0.02, 0, 0.02, 0, -0.02]),
    rotation("leftArm", "z", [-0.08, -0.1, -0.08, -0.06, -0.08]),
    rotation("rightArm", "z", [0.08, 0.06, 0.08, 0.1, 0.08]),
  ]);
  const dance = new THREE.AnimationClip("dance", 1.6, [
    new THREE.NumberKeyframeTrack(
      "body.position[y]",
      times,
      [0.82, 0.85, 0.82, 0.85, 0.82]
    ),
    rotation("spine", "z", [-0.12, 0, 0.12, 0, -0.12]),
    rotation("chest", "y", [-0.15, 0.1, 0.15, -0.1, -0.15]),
    rotation("leftArm", "z", [-0.3, -0.9, -0.3, -0.7, -0.3]),
    rotation("rightArm", "z", [0.7, 0.3, 0.9, 0.3, 0.7]),
    rotation("leftElbow", "x", [-0.2, -0.9, -0.2, -0.6, -0.2]),
    rotation("rightElbow", "x", [-0.6, -0.2, -0.9, -0.2, -0.6]),
    ...limbs.flatMap((limb, i) => [
      rotation(
        limb.thigh.name,
        "x",
        i ? [0, -0.12, 0, 0.12, 0] : [0, 0.12, 0, -0.12, 0]
      ),
      rotation(limb.knee.name, "x", [0.05, 0.2, 0.05, 0.2, 0.05]),
    ]),
  ]);
  const mixer = new THREE.AnimationMixer(root);
  const actions = {
    idle: mixer.clipAction(idle),
    dance: mixer.clipAction(dance),
  };
  let motion: "idle" | "dance" = "dance";
  actions.dance.play();
  let disposed = false;
  return {
    root,
    footprints: [{ minX: -0.8, maxX: 0.8, minZ: -0.5, maxZ: 0.5 }],
    configure(settings: GuestSettings) {
      const female = settings.character === "female";
      shirt.visible = !female;
      dress.visible = female;
      longHair.visible = female;
      arms.forEach((mesh) => {
        mesh.material = female ? skin : outfit;
      });
      legs.forEach((mesh) => {
        mesh.material = female ? skin : trousers;
      });
      if (settings.motion && settings.motion !== motion) {
        const previous = actions[motion];
        motion = settings.motion;
        actions[motion].reset().play().crossFadeFrom(previous, 0.35, false);
      }
      mixer.timeScale = settings.speed ?? 1;
      if (settings.outfit) outfit.color.set(settings.outfit);
      helper.visible = settings.skeleton ?? false;
    },
    updateVisibility(frustum: THREE.Frustum) {
      if (disposed) return false;
      root.updateWorldMatrix(true, false);
      worldBounds.copy(animationBounds).applyMatrix4(root.matrixWorld);
      root.visible = frustum.intersectsSphere(worldBounds);
      return root.visible;
    },
    update(delta: number, playing: boolean) {
      if (disposed || !playing) return;
      // Offscreen time is deliberately not accumulated: resume from the last pose.
      mixer.update(delta);
      root.updateMatrixWorld(true);
      meshes.forEach((mesh) => {
        // Selection/raycasting may request an exact box. Invalidate it only when
        // the pose changes; rendering uses the conservative sphere above.
        // Three initializes this field to null; its installed typings omit null.
        Reflect.set(mesh, "boundingBox", null);
      });
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
      helper.dispose();
      skeleton.dispose();
      meshes.forEach((mesh) => mesh.geometry.dispose());
      details.forEach((mesh) => mesh.geometry.dispose());
      [outfit, skin, trousers, shoes].forEach((material) => material.dispose());
      root.removeFromParent();
      root.clear();
    },
  };
}
