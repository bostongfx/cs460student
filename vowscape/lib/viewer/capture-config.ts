import type { DinnerConfig } from "./dinner-layout";
import type { WalkConfig } from "./walk-controls";
export type CaptureConfig = {
  walk?: WalkConfig;
  dinner?: DinnerConfig;
  /** Furniture defaults for a fresh venue; saved layouts are loaded separately. */
  initialLayout?: "empty" | "dinner";
  assetPath: string;
  /** Browser-stored capture identifier for planner imports. */
  localId?: string;
  designFloor?: number;
  creator: string;
  license: string;
  permissionRecord: string;
  rotation: [number, number, number];
  cameraFov?: number;
  designCameraOffset?: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
};
