import { IMPORTED_MODELS, isImportedModel } from "./imported-models";
import {
  dinnerPlan,
  TABLETOP_HEIGHT,
  type DinnerConfig,
  type FurnitureFootprint,
} from "./dinner-layout";
import {
  validObjectScale,
  type DesignItem,
  type DesignKind,
} from "./design-schema";
export type DesignArea = FurnitureFootprint;
export function localFootprints(
  kind: DesignKind,
  dinner: DinnerConfig
): FurnitureFootprint[] {
  if (kind === "dinner")
    return dinnerPlan({ ...dinner, center: [0, 0], floorHeight: 0 }).footprints;
  if (isImportedModel(kind)) {
    const model = IMPORTED_MODELS[kind];
    return [
      {
        minX: -model.halfWidth,
        maxX: model.halfWidth,
        minZ: -model.halfDepth,
        maxZ: model.halfDepth,
      },
    ];
  }
  const [x, z] =
    kind === "arch"
      ? [1.12, 0.3]
      : kind === "guest"
        ? [0.8, 0.5]
        : [0.36, 0.36];
  return [{ minX: -x!, maxX: x!, minZ: -z!, maxZ: z! }];
}
export function itemFootprints(item: DesignItem, dinner: DinnerConfig) {
  const scale = item.scale ?? 1;
  const c = Math.cos(item.yaw),
    s = Math.sin(item.yaw);
  return localFootprints(item.kind, dinner).map((box, index) => {
    const points = [
      [box.minX, box.minZ],
      [box.minX, box.maxZ],
      [box.maxX, box.minZ],
      [box.maxX, box.maxZ],
    ].map(([x, z]) => [
      item.x + scale * (c * x! + s * z!),
      item.z + scale * (-s * x! + c * z!),
    ]);
    const height = isImportedModel(item.kind)
      ? IMPORTED_MODELS[item.kind].height
      : item.kind === "dinner"
        ? index === 0
          ? TABLETOP_HEIGHT
          : 0.88
        : item.kind === "arch"
          ? 2.66
          : item.kind === "guest"
            ? 1.9
            : 0.9;
    return {
      minY: item.y ?? 0,
      maxY: (item.y ?? 0) + height * scale,
      minX: Math.min(...points.map((p) => p[0]!)),
      maxX: Math.max(...points.map((p) => p[0]!)),
      minZ: Math.min(...points.map((p) => p[1]!)),
      maxZ: Math.max(...points.map((p) => p[1]!)),
    };
  });
}
export function canPlace(
  item: DesignItem,
  items: readonly DesignItem[],
  dinner: DinnerConfig,
  area: DesignArea,
  obstacles: readonly FurnitureFootprint[]
) {
  if (!validObjectScale(item.scale ?? 1)) return false;
  if (!Number.isFinite(item.y ?? 0) || (item.y ?? 0) < 0) return false;
  const boxes = itemFootprints(item, dinner);
  const blocked = [
    ...obstacles.map((box) => ({ ...box, minY: -Infinity, maxY: Infinity })),
    ...items
      .filter(
        (other) =>
          other.id !== item.id &&
          other.id !== item.support?.tableId &&
          other.support?.tableId !== item.id
      )
      .flatMap((other) => itemFootprints(other, dinner)),
  ];
  const gap = 0.12;
  return boxes.every(
    (a) =>
      a.minX >= area.minX + 0.12 &&
      a.maxX <= area.maxX - 0.12 &&
      a.minZ >= area.minZ + 0.12 &&
      a.maxZ <= area.maxZ - 0.12 &&
      !blocked.some(
        (b) =>
          a.minY < b.maxY - 0.0001 &&
          a.maxY > b.minY + 0.0001 &&
          a.minX < b.maxX + gap &&
          a.maxX > b.minX - gap &&
          a.minZ < b.maxZ + gap &&
          a.maxZ > b.minZ - gap
      )
  );
}
