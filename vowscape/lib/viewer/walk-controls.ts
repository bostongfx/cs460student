import { Vector3, type PerspectiveCamera } from "three";

export type WalkConfig = {
  floorHeight: number;
  eyeHeight: number;
  radius: number;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  obstacles: { minX: number; maxX: number; minZ: number; maxZ: number }[];
  start: [number, number];
  lookAt: [number, number];
};

export function canStand(config: WalkConfig, x: number, z: number) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
  const { bounds: b, radius: r } = config;
  if (x < b.minX + r || x > b.maxX - r || z < b.minZ + r || z > b.maxZ - r)
    return false;
  return !config.obstacles.some((box) => {
    const closestX = Math.max(box.minX, Math.min(x, box.maxX));
    const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));
    return (x - closestX) ** 2 + (z - closestZ) ** 2 <= r * r;
  });
}

export function validateWalkConfig(config: WalkConfig) {
  const { bounds: b, radius: r } = config;
  const numbers = [
    config.floorHeight,
    config.eyeHeight,
    r,
    b.minX,
    b.maxX,
    b.minZ,
    b.maxZ,
    ...config.start,
    ...config.lookAt,
    ...config.obstacles.flatMap((box) => [
      box.minX,
      box.maxX,
      box.minZ,
      box.maxZ,
    ]),
  ];
  if (
    !numbers.every(Number.isFinite) ||
    r <= 0 ||
    config.eyeHeight <= 0 ||
    b.maxX - b.minX <= 2 * r ||
    b.maxZ - b.minZ <= 2 * r ||
    config.obstacles.some(
      (box) => box.minX > box.maxX || box.minZ > box.maxZ
    ) ||
    !canStand(config, ...config.start)
  )
    throw new Error(
      "Invalid venue walking configuration or blocked starting point."
    );
}

export function enterWalk(
  camera: PerspectiveCamera,
  config: WalkConfig,
  reset = false
) {
  const reposition =
    reset || !canStand(config, camera.position.x, camera.position.z);
  if (reposition)
    camera.position.set(
      config.start[0],
      config.floorHeight + config.eyeHeight,
      config.start[1]
    );
  camera.position.y = config.floorHeight + config.eyeHeight;
  if (reposition)
    camera.lookAt(config.lookAt[0], camera.position.y, config.lookAt[1]);
}

// A circular horizontal footprint on an approximate flat floor, with conservative keep-out boxes.
export function moveOnFloor(
  camera: PerspectiveCamera,
  config: WalkConfig,
  right: number,
  forward: number,
  distance: number
) {
  enterWalk(camera, config);
  const heading = camera.getWorldDirection(new Vector3());
  heading.y = 0;
  if (heading.lengthSq() < 1e-10) return;
  heading.normalize();
  const side = new Vector3().crossVectors(heading, new Vector3(0, 1, 0));
  const direction = heading
    .multiplyScalar(forward)
    .addScaledVector(side, right);
  if (!direction.lengthSq() || !Number.isFinite(distance) || distance <= 0)
    return;
  direction.normalize();
  // Substeps prevent passing through thin keep-out areas, including button-sized steps.
  const steps = Math.ceil(distance / (config.radius * 0.5));
  const dx = (direction.x * distance) / steps;
  const dz = (direction.z * distance) / steps;
  for (let i = 0; i < steps; i++) {
    const p = camera.position;
    if (canStand(config, p.x + dx, p.z)) p.x += dx;
    if (canStand(config, p.x, p.z + dz)) p.z += dz;
  }
}
