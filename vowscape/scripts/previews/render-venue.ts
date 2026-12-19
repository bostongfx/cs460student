import * as THREE from "three";
import { createCaptureLayer } from "../../lib/viewer/capture-layer";
import { createVenueScene, type VenueScene } from "../../lib/viewer/scene";
import { saveLayout, loadLayout } from "../../lib/viewer/layout-storage";
import type { DesignSnapshot } from "../../lib/viewer/design-schema";
import { createDesignObject } from "../../lib/viewer/design-factory";
import { additionalCaptures } from "../../lib/viewer/venue-captures";

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  preserveDrawingBuffer: true,
});
renderer.setSize(1280, 800);
renderer.setPixelRatio(1);
document.body.appendChild(renderer.domElement);

async function renderPreview(id: string, _female = false, calibration = false) {
  console.info(`Venue preview: starting ${id}`);
  const capture = additionalCaptures[id as keyof typeof additionalCaptures];
  if (!capture) throw new Error(`Unknown capture: ${id}`);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe6e1d8);
  scene.add(new THREE.HemisphereLight(0xfff6e9, 0x66765b, 2.6));
  const light = new THREE.DirectionalLight(0xffefdd, 3);
  light.position.set(6, 12, 8);
  scene.add(light);
  const camera = new THREE.PerspectiveCamera(
    capture.cameraFov ?? 55,
    1280 / 800,
    0.05,
    2000
  );
  camera.position.set(...capture.cameraPosition);
  camera.lookAt(new THREE.Vector3(...capture.cameraTarget));
  const layer = createCaptureLayer(renderer);
  scene.add(layer.root);
  let renderError: unknown;
  renderer.setAnimationLoop(() => {
    try {
      renderer.render(scene, camera);
    } catch (error) {
      renderError = error;
    }
  });
  try {
    await layer.load(capture, (message) => {
      if (message.startsWith("Decoding"))
        console.info(`Venue preview: ${id} ${message}`);
    });
    // Spark's depth sorting finishes asynchronously after the first rendered frames.
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    );
    await layer.waitForRender();
    if (renderError) throw renderError;
    renderer.render(scene, camera);
    const dataUrl = renderer.domElement.toDataURL("image/png");
    const calibrationViews: Record<string, string> = {};
    if (calibration && capture.dinner && capture.walk) {
      const dinner = createDesignObject("dinner", capture.dinner);
      dinner.root.position.set(
        capture.dinner.center[0],
        capture.walk.floorHeight,
        capture.dinner.center[1]
      );
      scene.add(dinner.root);
      const grid = new THREE.GridHelper(40, 40, 0xcc3355, 0x779977);
      grid.position.copy(dinner.root.position);
      grid.position.y += 0.02;
      scene.add(grid);
      camera.fov = 55;
      camera.updateProjectionMatrix();
      const center = dinner.root.position;
      camera.position.set(center.x + 7, center.y + 6.5, center.z + 7);
      camera.lookAt(center.clone().add(new THREE.Vector3(0, 0.6, 0)));
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      await layer.waitForRender();
      renderer.render(scene, camera);
      calibrationViews.placement = renderer.domElement.toDataURL("image/png");
      if (id === "tullynakill-church") {
        camera.fov = 85;
        camera.updateProjectionMatrix();
      }
      camera.position.set(
        center.x,
        center.y + (id === "tullynakill-church" ? 9 : 30),
        center.z + 0.01
      );
      camera.lookAt(center);
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      await layer.waitForRender();
      renderer.render(scene, camera);
      calibrationViews.overhead = renderer.domElement.toDataURL("image/png");
      dinner.dispose();
      grid.geometry.dispose();
      if (Array.isArray(grid.material))
        grid.material.forEach((material) => material.dispose());
      else grid.material.dispose();
    }
    return { path: `/venue-previews/${id}.webp`, dataUrl, calibrationViews };
  } finally {
    renderer.setAnimationLoop(null);
    layer.dispose();
    renderer.renderLists.dispose();
    scene.clear();
  }
}
let verifiedVenue: VenueScene | undefined;
let verifiedContainer: HTMLDivElement | undefined;
async function verifyVenue(id: string) {
  const capture = additionalCaptures[id as keyof typeof additionalCaptures];
  if (!capture) throw new Error(`Unknown venue: ${id}`);
  renderer.domElement.style.display = "none";
  document.body.style.margin = "0";
  const container = document.createElement("div");
  container.style.cssText = "width:1280px;height:800px";
  document.body.appendChild(container);
  verifiedContainer = container;
  let snapshot: DesignSnapshot = { items: [], selectedId: null };
  let resolveReady: () => void = () => {};
  let rejectReady: (reason: Error) => void = () => {};
  const ready = new Promise<void>((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });
  const instance = createVenueScene(
    container,
    (status) => {
      if (status.kind === "ready") resolveReady();
      if (status.kind === "error") rejectReady(new Error(status.message));
    },
    capture,
    {
      venueId: id,
      venueName: id,
      onChange: (value) => {
        snapshot = value;
      },
      onNotice: () => {},
    }
  );
  verifiedVenue = instance;
  await ready;
  const manager = instance.design;
  if (!manager) throw new Error(`Editor unavailable for ${id}`);
  const initialObjects = snapshot.items.length;
  if (capture.initialLayout === "empty" && initialObjects !== 0)
    throw new Error(`${id}: a fresh scene must not contain starter furniture`);
  const check = (condition: boolean, message: string) => {
    if (!condition) throw new Error(`${id}: ${message}`);
  };
  for (const mode of ["orbit", "look", "fly", "walk", "design"] as const)
    instance.setCameraMode(mode);
  instance.setCameraMode("orbit");
  instance.orbit(0.1);
  instance.zoom(0.95);
  instance.setCameraMode("look");
  instance.look(0.1, 0.1);
  instance.setCameraMode("fly");
  instance.setMoveSpeed(3);
  instance.move(0.1, 0.1, 0.1);
  instance.setCameraMode("walk");
  instance.move(0.1, 0, 0.1);
  instance.resetView();
  instance.setCameraMode("design");
  for (const character of ["male", "female"] as const) {
    check(
      manager.add("guest", undefined, { character }).ok,
      `cannot add ${character} character`
    );
    check(!manager.selected()?.dancing, "new characters must stand still");
    manager.setTransformMode("rotate");
    manager.setTransformMode("translate");
    check(manager.resize(0.5).ok, "size control failed");
    const guest = manager.selected()!;
    check(
      manager.transform(guest.x, guest.z, 0.2, guest.y).ok,
      "rotation failed"
    );
    check(
      manager.toggleDance().ok && manager.selected()!.dancing,
      "start dance failed"
    );
    check(
      manager.toggleDance().ok && !manager.selected()!.dancing,
      "pause dance failed"
    );
    const originalId = manager.selected()!.id;
    check(manager.duplicate().ok, "duplicate failed");
    check(manager.remove().ok, "delete duplicate failed");
    manager.select(originalId);
    check(manager.remove().ok, "delete failed");
  }
  check(manager.add("dinner").ok, "user-added table unavailable");
  const table = manager.selected()!;
  check(manager.add("flowers").ok, "flowers unavailable");
  check(
    manager.transform(table.x, table.z, 0).ok,
    "tabletop attachment failed"
  );
  check(manager.resize(0.5).ok, "tabletop size control failed");
  const exported = manager.export();
  await saveLayout(exported);
  check(manager.replace(await loadLayout(id)).ok, "browser save/load failed");
  check(
    (await loadLayout(`${id}-different-venue`)) === undefined,
    "saved layouts must stay venue-specific"
  );
  check(
    manager.replace(JSON.parse(JSON.stringify(exported))).ok,
    "layout reload failed"
  );
  manager.select(exported.items.find((item) => item.kind === "flowers")!.id);
  instance.frameDinner();
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    venueId: id,
    initialObjects,
    status: "passed",
    cameraModes: ["orbit", "look", "fly", "walk", "design"],
    controls: [
      "selection",
      "rotation ring",
      "position",
      "size",
      "male character",
      "female character",
      "dance start/pause",
      "delete",
      "duplicate",
      "browser save/load",
      "tabletop placement",
      "JSON export/reload",
    ],
    objectsAfterReload: snapshot.items.length,
  };
}
function disposeVerifiedVenue() {
  verifiedVenue?.dispose();
  verifiedContainer?.remove();
  verifiedVenue = undefined;
  verifiedContainer = undefined;
  renderer.domElement.style.display = "";
}

Object.assign(window, {
  previewReady: true,
  previewVariants: Object.keys(additionalCaptures).map((kind) => ({
    kind,
    female: false,
  })),
  renderPreview,
  verifyVenue,
  disposeVerifiedVenue,
});
