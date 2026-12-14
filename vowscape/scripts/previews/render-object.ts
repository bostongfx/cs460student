import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createDesignObject } from "../../lib/viewer/design-factory";
import { DESIGN_KINDS, type DesignKind } from "../../lib/viewer/design-schema";
import { isImportedModel } from "../../lib/viewer/imported-models";
import { objectPreviewPath } from "../../lib/viewer/object-previews";
import { getVenue } from "../../lib/venues";

const width = 640,
  height = 416;
const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(width, height);
renderer.setPixelRatio(1);
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xfff6e9, 0x66765b, 2));
const key = new THREE.DirectionalLight(0xffefdd, 2.5);
key.position.set(6, 12, 8);
scene.add(key);
const fill = new THREE.DirectionalLight(0xffffff, 0.7);
fill.position.set(-5, 4, -3);
scene.add(fill);
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
const environment = pmrem.fromScene(room);
scene.environment = environment.texture;
scene.environmentIntensity = 0.7;
room.dispose();
pmrem.dispose();
const dinner = getVenue("capitoline-courtyard")?.capture?.dinner;
if (!dinner)
  throw new Error("The catalogue's dinner configuration is missing.");
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 1000);

function frameObject(root: THREE.Object3D, kind: DesignKind) {
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(root, true);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  if (bounds.isEmpty() || !Number.isFinite(size.length()))
    throw new Error(`No renderable bounds for ${kind}`);
  const direction = new THREE.Vector3(
    ...(kind === "dinner" ? ([5, 6, 8] as const) : ([4, 2.8, 7] as const))
  ).normalize();
  camera.position
    .copy(center)
    .addScaledVector(direction, size.length() * 2 + 5);
  camera.lookAt(center);
  camera.updateMatrixWorld(true);
  const viewBounds = new THREE.Box3();
  for (const x of [bounds.min.x, bounds.max.x])
    for (const y of [bounds.min.y, bounds.max.y])
      for (const z of [bounds.min.z, bounds.max.z]) {
        viewBounds.expandByPoint(
          new THREE.Vector3(x, y, z).applyMatrix4(camera.matrixWorldInverse)
        );
      }
  const span =
    Math.max(
      viewBounds.max.y - viewBounds.min.y,
      (viewBounds.max.x - viewBounds.min.x) / (width / height)
    ) * 1.18;
  const midX = (viewBounds.min.x + viewBounds.max.x) / 2;
  const midY = (viewBounds.min.y + viewBounds.max.y) / 2;
  const offset = new THREE.Vector3();
  offset
    .setFromMatrixColumn(camera.matrixWorld, 0)
    .multiplyScalar(midX)
    .addScaledVector(
      new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1),
      midY
    );
  camera.position.add(offset);
  camera.left = (-span * (width / height)) / 2;
  camera.right = -camera.left;
  camera.top = span / 2;
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
}

const variants = DESIGN_KINDS.flatMap<{ kind: DesignKind; female: boolean }>(
  (kind) =>
    kind === "guest"
      ? [
          { kind, female: false },
          { kind, female: true },
        ]
      : [{ kind, female: false }]
);
async function renderPreview(kind: DesignKind, female = false) {
  let ready: () => void = () => {};
  let failed: (error: Error) => void = () => {};
  const loaded = new Promise<void>((resolve, reject) => {
    ready = resolve;
    failed = reject;
  });
  const object = createDesignObject(kind, dinner!, {
    onReady: ready,
    onNotice: (message) => {
      if (message.includes("could not load")) failed(new Error(message));
    },
  });
  scene.add(object.root);
  try {
    if (isImportedModel(kind)) await loaded;
    if ("configure" in object)
      object.configure({
        character: female ? "female" : "male",
        skeleton: false,
      });
    object.update(0, false);
    frameObject(object.root, kind);
    renderer.render(scene, camera);
    await renderer.compileAsync(scene, camera);
    renderer.render(scene, camera);
    return {
      path: objectPreviewPath(kind, female),
      dataUrl: renderer.domElement.toDataURL("image/png"),
    };
  } finally {
    object.dispose();
    renderer.renderLists.dispose();
  }
}
Object.assign(window, {
  previewReady: true,
  previewVariants: variants,
  renderPreview,
});
