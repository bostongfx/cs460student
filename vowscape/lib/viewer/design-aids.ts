import * as THREE from "three";
import type { DesignItem } from "./design-schema";
import type { DesignArea } from "./design-placement";

export const GRID_STEP = 0.25;
const VISIBLE_GRID_STEP = 1;
export const DEFAULT_DESIGN_AIDS = {
  grid: true,
  positionSnap: true,
};
export type DesignAids = typeof DEFAULT_DESIGN_AIDS;
const near = (a: number, b: number) => Math.abs(a - b) < 0.0001;
export function snapTransform(
  previous: DesignItem,
  candidate: DesignItem,
  aids: DesignAids
): DesignItem {
  const snap = (value: number, step: number) => Math.round(value / step) * step;
  return {
    ...candidate,
    x:
      aids.positionSnap && !near(previous.x, candidate.x)
        ? snap(candidate.x, GRID_STEP)
        : candidate.x,
    z:
      aids.positionSnap && !near(previous.z, candidate.z)
        ? snap(candidate.z, GRID_STEP)
        : candidate.z,
  };
}
export function createDesignAids(
  scene: THREE.Scene,
  area: DesignArea,
  floor: number
) {
  const root = new THREE.Group();
  root.name = "design-placement-aids";
  root.visible = false;
  scene.add(root);
  function lines(points: number[], color: number, opacity: number) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(points, 3)
    );
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthTest: false,
      depthWrite: false,
    });
    const object = new THREE.LineSegments(geometry, material);
    object.renderOrder = 1000;
    root.add(object);
    return object;
  }
  const y = floor + 0.025;
  const points: number[] = [];
  for (
    let x = Math.ceil(area.minX / VISIBLE_GRID_STEP) * VISIBLE_GRID_STEP;
    x <= area.maxX;
    x += VISIBLE_GRID_STEP
  )
    points.push(x, y, area.minZ, x, y, area.maxZ);
  for (
    let z = Math.ceil(area.minZ / VISIBLE_GRID_STEP) * VISIBLE_GRID_STEP;
    z <= area.maxZ;
    z += VISIBLE_GRID_STEP
  )
    points.push(area.minX, y, z, area.maxX, y, z);
  const grid = lines(points, 0xd9e6dc, 0.22);
  return {
    update(enabled: boolean, aids: DesignAids) {
      root.visible = enabled;
      grid.visible = aids.grid;
    },
    dispose() {
      root.removeFromParent();
      for (const object of [grid]) {
        object.geometry.dispose();
        object.material.dispose();
      }
    },
  };
}
