// Dimensions are in scene metres. Footprints conservatively enclose the scaled assets.
export const IMPORTED_MODELS = {
  "wedding-gazebo": {
    label: "Wedding gazebo",
    url: "/Wedding_gazebo.glb",
    height: 3,
    halfWidth: 1.46,
    halfDepth: 1.46,
  },
  "white-couch": {
    label: "White couch",
    url: "/WhiteCouch.glb",
    height: 1,
    halfWidth: 0.42,
    halfDepth: 0.17,
  },
  "flower-stand": {
    label: "Vertical flower stand",
    url: "/VerticalFlowerStand.glb",
    height: 1.8,
    halfWidth: 0.62,
    halfDepth: 0.34,
  },
  "flower-vase": {
    label: "Flower vase",
    url: "/FlowerVase.glb",
    height: 1,
    halfWidth: 0.35,
    halfDepth: 0.35,
  },
  "white-flower-vase": {
    label: "White flower vase",
    url: "/WhiteFlowerVase.glb",
    height: 1,
    halfWidth: 0.48,
    halfDepth: 0.44,
  },
  mirror: {
    label: "Mirror",
    url: "/Mirror.glb",
    height: 1.8,
    halfWidth: 0.5,
    halfDepth: 0.08,
  },
} as const;
export type ImportedModelKind = keyof typeof IMPORTED_MODELS;
export function isImportedModel(kind: string): kind is ImportedModelKind {
  return Object.hasOwn(IMPORTED_MODELS, kind);
}
