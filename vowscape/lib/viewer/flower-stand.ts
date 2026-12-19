import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { IMPORTED_MODELS, type ImportedModelKind } from "./imported-models";
import { assetPath } from "@/lib/asset-path";

type ModelCallbacks = {
  onReady?: () => void;
  onNotice?: (message: string) => void;
};

export function createFlowerStand(callbacks: ModelCallbacks = {}) {
  return createImportedObject("flower-stand", callbacks);
}

// Center each imported model and place its base on the floor.
export function createImportedObject(
  kind: ImportedModelKind,
  callbacks: ModelCallbacks = {}
) {
  const config = IMPORTED_MODELS[kind];
  const root = new THREE.Group();
  root.name = kind;
  const geometry = new THREE.BoxGeometry(
    config.halfWidth * 2,
    config.height,
    config.halfDepth * 2
  );
  const material = new THREE.MeshBasicMaterial({
    color: "#6f875d",
    wireframe: true,
  });
  const placeholder = new THREE.Mesh(geometry, material);
  placeholder.position.y = config.height / 2;
  root.add(placeholder);
  let disposed = false;

  function release(model: THREE.Object3D) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    model.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      geometries.add(node.geometry);
      for (const mat of Array.isArray(node.material)
        ? node.material
        : [node.material]) {
        materials.add(mat);
        for (const value of Object.values(mat)) {
          if (value instanceof THREE.Texture) textures.add(value);
        }
      }
    });
    geometries.forEach((value) => value.dispose());
    materials.forEach((value) => value.dispose());
    textures.forEach((value) => value.dispose());
  }

  callbacks.onNotice?.(`Loading ${config.label.toLowerCase()}…`);
  void new GLTFLoader()
    .loadAsync(assetPath(config.url))
    .then((gltf) => {
      const model = gltf.scene;
      if (disposed) {
        release(model);
        return;
      }
      const bounds = new THREE.Box3().setFromObject(model);
      const size = bounds.getSize(new THREE.Vector3());
      if (!Number.isFinite(size.y) || size.y <= 0) {
        release(model);
        throw new Error("The model has no usable height.");
      }
      model.scale.multiplyScalar(config.height / size.y);
      const fitted = new THREE.Box3().setFromObject(model);
      const center = fitted.getCenter(new THREE.Vector3());
      model.position.sub(new THREE.Vector3(center.x, fitted.min.y, center.z));
      root.remove(placeholder);
      geometry.dispose();
      material.dispose();
      root.add(model);
      callbacks.onReady?.();
      callbacks.onNotice?.(`${config.label} ready.`);
    })
    .catch(() => {
      if (!disposed)
        callbacks.onNotice?.(
          `The ${config.label.toLowerCase()} could not load. Remove it and add it again to retry.`
        );
    });

  return {
    root,
    footprints: [
      {
        minX: -config.halfWidth,
        maxX: config.halfWidth,
        minZ: -config.halfDepth,
        maxZ: config.halfDepth,
      },
    ],
    update(_delta: number, _dancing: boolean) {},
    dispose() {
      if (disposed) return;
      disposed = true;
      release(root);
      root.removeFromParent();
      root.clear();
    },
  };
}
