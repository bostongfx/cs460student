import type { GuestSettings } from "./skinned-guest";
export const DESIGN_KINDS = [
  "dinner",
  "flowers",
  "arch",
  "wedding-gazebo",
  "guest",
  "flower-stand",
  "flower-vase",
  "white-flower-vase",
  "mirror",
  "white-couch",
] as const;
export type DesignKind = (typeof DESIGN_KINDS)[number];
export const DESIGN_LABELS: Record<DesignKind, string> = {
  dinner: "Dinner table and chairs",
  flowers: "Flower arrangement",
  arch: "Wedding arch",
  "wedding-gazebo": "Wedding gazebo",
  guest: "Character",
  "flower-stand": "Vertical flower stand",
  "flower-vase": "Flower vase",
  "white-flower-vase": "White flower vase",
  mirror: "Mirror",
  "white-couch": "White couch",
};
export const MIN_OBJECT_SCALE = 0.1;
export const MAX_OBJECT_SCALE = 3;
export function validObjectScale(value: number) {
  return (
    Number.isFinite(value) &&
    value >= MIN_OBJECT_SCALE &&
    value <= MAX_OBJECT_SCALE
  );
}
export type DesignItem = {
  id: string;
  kind: DesignKind;
  x: number;
  /** Height above the venue floor. Missing in older layouts means zero. */
  y?: number;
  z: number;
  yaw: number;
  /** Uniform size multiplier for a placed object; older layouts default to 1. */
  scale?: number;
  dancing: boolean;
  guest?: GuestSettings;
  support?: { tableId: string; x: number; z: number; yaw: number };
};
export type LayoutDocument = {
  version: 1;
  venueId: string;
  items: DesignItem[];
};
export type DesignSnapshot = { items: DesignItem[]; selectedId: string | null };
export type DesignResult = { ok: true } | { ok: false; message: string };
export function parseLayout(value: unknown, venueId: string): LayoutDocument {
  if (!value || typeof value !== "object")
    throw new Error("Choose a Vowscape layout JSON file.");
  const doc = value as Partial<LayoutDocument>;
  if (doc.version !== 1)
    throw new Error("This layout version is not supported.");
  if (doc.venueId !== venueId)
    throw new Error("This layout belongs to a different environment.");
  if (!Array.isArray(doc.items) || doc.items.length > 40)
    throw new Error("A layout must contain at most 40 objects.");
  const ids = new Set<string>();
  const items = doc.items.map((raw: unknown): DesignItem => {
    if (!raw || typeof raw !== "object")
      throw new Error("Invalid layout object.");
    const item = raw as DesignItem;
    if (
      typeof item.id !== "string" ||
      !item.id ||
      item.id.length > 100 ||
      ids.has(item.id) ||
      !DESIGN_KINDS.includes(item.kind) ||
      ![item.x, item.z, item.yaw].every(Number.isFinite) ||
      (item.y !== undefined && (!Number.isFinite(item.y) || item.y < 0)) ||
      (item.scale !== undefined && !validObjectScale(item.scale)) ||
      typeof item.dancing !== "boolean"
    )
      throw new Error(
        "Invalid object identifiers, types, or transforms in layout."
      );
    let support: DesignItem["support"];
    if (item.support !== undefined) {
      const value = item.support;
      if (
        !value ||
        typeof value !== "object" ||
        Array.isArray(value) ||
        typeof value.tableId !== "string" ||
        !value.tableId ||
        ![value.x, value.z, value.yaw].every(Number.isFinite)
      )
        throw new Error("Invalid tabletop attachment.");
      support = {
        tableId: value.tableId,
        x: value.x,
        z: value.z,
        yaw: value.yaw,
      };
    }
    let guest: GuestSettings | undefined;
    if (item.guest !== undefined) {
      const settings = item.guest;
      if (
        item.kind !== "guest" ||
        !settings ||
        typeof settings !== "object" ||
        Array.isArray(settings) ||
        (settings.character !== undefined &&
          !["male", "female"].includes(settings.character)) ||
        (settings.motion !== undefined &&
          !["idle", "dance"].includes(settings.motion)) ||
        (settings.speed !== undefined &&
          (!Number.isFinite(settings.speed) ||
            settings.speed < 0.25 ||
            settings.speed > 2)) ||
        (settings.outfit !== undefined &&
          (typeof settings.outfit !== "string" ||
            !/^#[0-9a-f]{6}$/i.test(settings.outfit))) ||
        (settings.skeleton !== undefined &&
          typeof settings.skeleton !== "boolean")
      )
        throw new Error("Invalid guest animation settings.");
      guest = {
        ...(settings.character !== undefined
          ? { character: settings.character }
          : {}),
        motion: settings.motion ?? "dance",
        speed: settings.speed ?? 1,
        outfit: settings.outfit ?? "#6f875d",
        skeleton: settings.skeleton ?? false,
      };
    }
    ids.add(item.id);
    return {
      id: item.id,
      kind: item.kind,
      x: item.x,
      ...(item.y !== undefined ? { y: item.y } : {}),
      z: item.z,
      yaw: item.yaw,
      ...(item.scale !== undefined ? { scale: item.scale } : {}),
      dancing: item.dancing,
      ...(guest ? { guest } : {}),
      ...(support ? { support } : {}),
    };
  });
  for (const item of items) {
    if (
      item.support &&
      (!["flowers", "flower-vase", "white-flower-vase"].includes(item.kind) ||
        !items.some(
          (table) =>
            table.id === item.support!.tableId && table.kind === "dinner"
        ))
    )
      throw new Error("Invalid tabletop support reference.");
  }
  return { version: 1, venueId, items };
}
