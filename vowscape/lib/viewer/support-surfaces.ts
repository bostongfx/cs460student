import type { DesignItem, DesignKind } from "./design-schema";
import { TABLETOP_HEIGHT, type DinnerConfig } from "./dinner-layout";
import { localFootprints } from "./design-placement";

export function canUseTabletop(kind: DesignKind) {
  return (
    kind === "flowers" || kind === "flower-vase" || kind === "white-flower-vase"
  );
}

export function tabletop(table: DesignItem, dinner: DinnerConfig) {
  return {
    tableId: table.id,
    height: (table.y ?? 0) + TABLETOP_HEIGHT * (table.scale ?? 1),
    minX: -dinner.length / 2 + 0.06,
    maxX: dinner.length / 2 - 0.06,
    minZ: -dinner.width / 2 + 0.06,
    maxZ: dinner.width / 2 - 0.06,
  };
}

export function attachmentAt(item: DesignItem, table: DesignItem) {
  const dx = item.x - table.x,
    dz = item.z - table.z;
  const c = Math.cos(table.yaw),
    s = Math.sin(table.yaw);
  return {
    tableId: table.id,
    x: (c * dx - s * dz) / (table.scale ?? 1),
    z: (s * dx + c * dz) / (table.scale ?? 1),
    yaw: item.yaw - table.yaw,
  };
}

export function fitsTabletop(
  item: DesignItem,
  table: DesignItem,
  dinner: DinnerConfig
) {
  const local = attachmentAt(item, table);
  const surface = tabletop(table, dinner);
  const scale = (item.scale ?? 1) / (table.scale ?? 1);
  const c = Math.cos(local.yaw),
    s = Math.sin(local.yaw);
  return localFootprints(item.kind, dinner).every((box) =>
    [box.minX, box.maxX].every((x) =>
      [box.minZ, box.maxZ].every((z) => {
        const px = local.x + scale * (c * x + s * z),
          pz = local.z + scale * (-s * x + c * z);
        return (
          px >= surface.minX - 1e-6 &&
          px <= surface.maxX + 1e-6 &&
          pz >= surface.minZ - 1e-6 &&
          pz <= surface.maxZ + 1e-6
        );
      })
    )
  );
}

// Attachments use unscaled table-local coordinates so they follow table moves,
// rotation and resizing without changing the decoration’s own size.
// Validation can be skipped only for transient visual previews.
export function resolveSupports(
  items: readonly DesignItem[],
  dinner: DinnerConfig,
  validate = true
): DesignItem[] {
  return items.map((item) => {
    if (!item.support) return item;
    const table = items.find((other) => other.id === item.support!.tableId);
    if (!table || table.kind !== "dinner" || !canUseTabletop(item.kind))
      throw new Error(
        "A tabletop decoration must reference an existing dinner table."
      );
    const local = item.support,
      c = Math.cos(table.yaw),
      s = Math.sin(table.yaw);
    const resolved = {
      ...item,
      x: table.x + (table.scale ?? 1) * (c * local.x + s * local.z),
      z: table.z + (table.scale ?? 1) * (-s * local.x + c * local.z),
      y: tabletop(table, dinner).height,
      yaw: table.yaw + local.yaw,
    };
    if (validate && !fitsTabletop(resolved, table, dinner))
      throw new Error("Keep the entire decoration inside the tabletop edges.");
    return resolved;
  });
}

export function snapToSupport(
  previous: DesignItem | undefined,
  candidate: DesignItem,
  items: readonly DesignItem[],
  dinner: DinnerConfig
): DesignItem {
  const { support: _support, ...free } = candidate;
  if (!canUseTabletop(candidate.kind)) return free;
  // Deliberate vertical movement releases an attachment; horizontal movement can snap onto a table.
  const vertical =
    previous && Math.abs((previous.y ?? 0) - (candidate.y ?? 0)) > 1e-5;
  if (vertical) return free;
  const tables = items
    .filter((item) => item.kind === "dinner")
    .sort((a, b) => (b.y ?? 0) - (a.y ?? 0));
  for (const table of tables) {
    if (fitsTabletop(free, table, dinner))
      return {
        ...free,
        y: tabletop(table, dinner).height,
        support: attachmentAt(free, table),
      };
  }
  return previous?.support ? { ...free, y: 0 } : free;
}
