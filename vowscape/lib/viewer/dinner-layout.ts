import {
  BoxGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  Vector3,
  Euler,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const TABLETOP_HEIGHT = 0.8;

export type DinnerConfig = {
  center: [number, number];
  floorHeight: number;
  length: number;
  width: number;
  seatsPerSide: number;
};
export type FurnitureFootprint = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
};
export function dinnerPlan(config: DinnerConfig) {
  if (
    !Number.isInteger(config.seatsPerSide) ||
    config.seatsPerSide < 1 ||
    config.seatsPerSide > 60 ||
    ![...config.center, config.floorHeight, config.length, config.width].every(
      Number.isFinite
    ) ||
    config.length < 2 ||
    config.width < 0.8
  )
    throw new Error("Invalid dinner table configuration.");
  const [cx, cz] = config.center;
  const spacing = (config.length - 1.2) / config.seatsPerSide;
  const seats: { x: number; z: number; yaw: number }[] = [];
  for (let i = 0; i < config.seatsPerSide; i++) {
    const x = cx - config.length / 2 + 0.6 + spacing * (i + 0.5);
    seats.push(
      { x, z: cz - config.width / 2 - 0.46, yaw: Math.PI },
      { x, z: cz + config.width / 2 + 0.46, yaw: 0 }
    );
  }
  seats.push(
    { x: cx - config.length / 2 - 0.46, z: cz, yaw: -Math.PI / 2 },
    { x: cx + config.length / 2 + 0.46, z: cz, yaw: Math.PI / 2 }
  );
  const table = {
    minX: cx - config.length / 2,
    maxX: cx + config.length / 2,
    minZ: cz - config.width / 2,
    maxZ: cz + config.width / 2,
  };
  const footprints: FurnitureFootprint[] = [
    table,
    ...seats.map(({ x, z }) => ({
      minX: x - 0.28,
      maxX: x + 0.28,
      minZ: z - 0.28,
      maxZ: z + 0.28,
    })),
  ];
  return { seats, footprints };
}

// Original procedural furniture: one reusable preset, not an editable model library yet.
export function createDinnerLayout(config: DinnerConfig) {
  const plan = dinnerPlan(config);
  const root = new Group();
  root.name = "dinner-ceremony";
  root.position.y = config.floorHeight;
  root.userData = { preset: "long-dinner-table", seatCount: plan.seats.length };
  const wood = new MeshStandardMaterial({ color: "#79543e", roughness: 0.76 });
  const linen = new MeshStandardMaterial({ color: "#e9dfcf", roughness: 0.94 });
  const cushion = new MeshStandardMaterial({
    color: "#a5af98",
    roughness: 0.9,
  });
  wood.name = "warm-walnut";
  linen.name = "ivory-linen";
  cushion.name = "sage-upholstery";
  const box = new BoxGeometry(1, 1, 1);
  const topGeometry = new RoundedBoxGeometry(
    config.length,
    0.08,
    config.width,
    3,
    0.035
  );
  const seatGeometry = new RoundedBoxGeometry(0.46, 0.065, 0.46, 2, 0.025);
  const tabletop = new Mesh(topGeometry, linen);
  tabletop.name = "continuous-dinner-tabletop";
  tabletop.position.set(
    config.center[0],
    TABLETOP_HEIGHT - 0.04,
    config.center[1]
  );
  root.add(tabletop);
  const woodParts: Matrix4[] = [];
  const cushions: Matrix4[] = [];
  const rotation = new Quaternion();
  const scale = new Vector3();
  const position = new Vector3();
  function part(
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    yaw = 0
  ) {
    rotation.setFromEuler(new Euler(0, yaw, 0));
    return new Matrix4().compose(
      position.set(x, y, z),
      rotation,
      scale.set(sx, sy, sz)
    );
  }
  const [cx, cz] = config.center;
  // Joined banquet table: continuous linen top, apron, sturdy repeated supports.
  for (const z of [-1, 1])
    woodParts.push(
      part(
        cx,
        0.65,
        cz + z * (config.width / 2 - 0.09),
        config.length - 0.1,
        0.14,
        0.07
      )
    );
  for (let i = 0; i < 4; i++) {
    const x = cx - config.length / 2 + 0.65 + (i * (config.length - 1.3)) / 3;
    for (const z of [-1, 1])
      woodParts.push(
        part(x, 0.28, cz + z * (config.width / 2 - 0.16), 0.09, 0.88, 0.09)
      );
    woodParts.push(part(x, 0.21, cz, 0.075, 0.08, config.width - 0.2));
  }
  for (const seat of plan.seats) {
    // Local chair front points -Z; backs face outward from the dinner table.
    const transform = new Matrix4()
      .makeRotationY(seat.yaw)
      .setPosition(seat.x, 0, seat.z);
    function chairPart(
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number
    ) {
      woodParts.push(transform.clone().multiply(part(x, y, z, sx, sy, sz)));
    }
    cushions.push(
      transform.clone().multiply(new Matrix4().makeTranslation(0, 0.46, 0))
    );
    for (const x of [-0.19, 0.19]) {
      chairPart(x, 0.14, -0.19, 0.045, 0.58, 0.045);
      chairPart(x, 0.35, 0.2, 0.045, 1, 0.045);
    }
    chairPart(0, 0.415, 0, 0.5, 0.055, 0.5);
    chairPart(0, 0.84, 0.2, 0.47, 0.075, 0.05);
    for (const x of [-0.12, 0, 0.12])
      chairPart(x, 0.66, 0.2, 0.025, 0.3, 0.025);
    for (const z of [-0.18, 0.18]) chairPart(0, 0.2, z, 0.4, 0.035, 0.035);
  }
  const frames = new InstancedMesh(box, wood, woodParts.length);
  frames.name = "table-and-chair-walnut-frames";
  woodParts.forEach((matrix, i) => frames.setMatrixAt(i, matrix));
  frames.instanceMatrix.needsUpdate = true;
  frames.computeBoundingSphere();
  const seats = new InstancedMesh(seatGeometry, cushion, cushions.length);
  seats.name = "dinner-chair-cushions";
  cushions.forEach((matrix, i) => seats.setMatrixAt(i, matrix));
  seats.instanceMatrix.needsUpdate = true;
  seats.computeBoundingSphere();
  root.add(frames, seats);
  // A few draw calls for all chairs; no downloaded models or texture dependencies.
  let disposed = false;
  return {
    root,
    seatCount: plan.seats.length,
    footprints: plan.footprints,
    dispose() {
      if (disposed) return;
      disposed = true;
      root.removeFromParent();
      root.clear();
      box.dispose();
      topGeometry.dispose();
      seatGeometry.dispose();
      wood.dispose();
      linen.dispose();
      cushion.dispose();
      frames.dispose();
      seats.dispose();
    },
  };
}
