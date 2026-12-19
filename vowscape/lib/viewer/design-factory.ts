import * as THREE from "three";
import { createSkinnedGuest } from "./skinned-guest";
import {
  createDinnerLayout,
  type DinnerConfig,
  type FurnitureFootprint,
} from "./dinner-layout";
import type { DesignKind } from "./design-schema";
import { createImportedObject } from "./flower-stand";
import { isImportedModel } from "./imported-models";

export function createDesignObject(
  kind: DesignKind,
  dinnerConfig: DinnerConfig,
  callbacks: { onReady?: () => void; onNotice?: (message: string) => void } = {}
) {
  if (isImportedModel(kind)) return createImportedObject(kind, callbacks);
  if (kind === "guest") return createSkinnedGuest();
  if (kind === "dinner") {
    const dinner = createDinnerLayout({
      ...dinnerConfig,
      center: [0, 0],
      floorHeight: 0,
    });
    return {
      root: dinner.root,
      footprints: dinner.footprints,
      update: (_delta: number, _dancing: boolean) => {},
      dispose: dinner.dispose,
    };
  }
  const root = new THREE.Group();
  root.name = kind;
  const geometries = new Set<THREE.BufferGeometry>(),
    materials = new Set<THREE.Material>();
  const material = (color: string) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
    materials.add(m);
    return m;
  };
  const ivory = material("#e8dbc6"),
    pink = material("#bc8095"),
    green = material("#6f875d"),
    wood = material("#79543e");
  function mesh(
    geometry: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Group = root
  ) {
    geometries.add(geometry);
    const m = new THREE.Mesh(geometry, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  let footprint: FurnitureFootprint = {
    minX: -0.3,
    maxX: 0.3,
    minZ: -0.3,
    maxZ: 0.3,
  };
  if (kind === "flowers") {
    mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.38, 16), ivory, 0, 0.19, 0);
    const blossom = new THREE.SphereGeometry(0.09, 8, 6);
    geometries.add(blossom);
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.39996,
        radius = i === 0 ? 0 : 0.19,
        x = Math.cos(angle) * radius,
        z = Math.sin(angle) * radius,
        top = 0.64 + (i % 3) * 0.07;
      mesh(
        new THREE.CylinderGeometry(0.012, 0.012, top - 0.3, 5),
        green,
        x,
        (top + 0.3) / 2,
        z
      );
      const leaf = mesh(blossom, green, x + 0.06, 0.48, z);
      leaf.scale.set(1.5, 0.4, 0.7);
      for (let j = 0; j < 5; j++) {
        const a = (j * Math.PI * 2) / 5;
        const petal = mesh(
          blossom,
          i % 3 ? pink : ivory,
          x + Math.cos(a) * 0.055,
          top,
          z + Math.sin(a) * 0.055
        );
        petal.scale.set(0.85, 0.45, 0.85);
      }
      mesh(new THREE.SphereGeometry(0.035, 6, 4), ivory, x, top + 0.02, z);
    }
    footprint = { minX: -0.36, maxX: 0.36, minZ: -0.36, maxZ: 0.36 };
  } else if (kind === "arch") {
    for (const x of [-0.9, 0.9]) {
      mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 10), ivory, x, 0.85, 0);
      mesh(new THREE.BoxGeometry(0.38, 0.08, 0.5), wood, x, 0.04, 0);
    }
    mesh(new THREE.TorusGeometry(0.9, 0.06, 8, 32, Math.PI), ivory, 0, 1.7, 0);
    footprint = { minX: -1.12, maxX: 1.12, minZ: -0.3, maxZ: 0.3 };
  }

  let disposed = false;
  return {
    root,
    footprints: [footprint],
    update(delta: number, dancing: boolean) {
      void delta;
      void dancing;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      root.removeFromParent();
      root.clear();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
