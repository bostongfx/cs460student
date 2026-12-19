import type { DesignKind } from "./design-schema";
import { assetPath } from "@/lib/asset-path";

export function objectPreviewPath(kind: DesignKind, female = false) {
  const name = kind === "guest" ? `guest-${female ? "female" : "male"}` : kind;
  return assetPath(`/previews/${name}.webp`);
}
