import { createDesignManager, type DesignManager } from "./design-manager";
import type { DesignSnapshot } from "./design-schema";
import { enterWalk, moveOnFloor, validateWalkConfig } from "./walk-controls";
import { createFlyControls } from "./fly-controls";
import { createLookControls } from "./look-controls";
import type { CaptureConfig } from "./capture-config";
import * as THREE from "three";
import { createCaptureLayer } from "./capture-layer";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export type ViewerStatus = {
  kind: "loading" | "ready" | "placeholder" | "error";
  message: string;
};
export type CameraMode = "orbit" | "look" | "fly" | "walk" | "design";
export type VenueScene = {
  design: DesignManager | null;
  setCameraMode: (mode: CameraMode) => void;
  look: (yaw: number, pitch: number) => void;
  move: (right: number, up: number, forward: number) => void;
  setMoveSpeed: (speed: number) => void;
  resetView: () => void;
  frameDinner: () => void;
  orbit: (radians: number) => void;
  zoom: (factor: number) => void;
  dispose: () => void;
};

// This module owns rendering and resources. React owns only UI and lifecycle.
// The capture and object roots are separate so Spark can share this scene with meshes.
export function createVenueScene(
  container: HTMLElement,
  onStatus: (status: ViewerStatus) => void,
  capture: CaptureConfig | null = null,
  designOptions?: {
    venueId: string;
    venueName?: string;
    onChange: (snapshot: DesignSnapshot) => void;
    onNotice: (message: string) => void;
  }
): VenueScene {
  const venueName = designOptions?.venueName ?? "Venue";
  let renderer: THREE.WebGLRenderer | undefined;
  let controls: OrbitControls | undefined;
  let observer: ResizeObserver | undefined;
  let disposed = false;
  let cameraMode: CameraMode = "orbit";
  let walkConfig = capture?.walk;
  let lookControls: ReturnType<typeof createLookControls> | undefined;
  let flyControls: ReturnType<typeof createFlyControls> | undefined;
  let walkControls: ReturnType<typeof createFlyControls> | undefined;
  let previousTime: number | null = null;
  let design: DesignManager | undefined;
  let captureReady = false;
  const scene = new THREE.Scene();
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  let captures: ReturnType<typeof createCaptureLayer> | undefined;
  const objectRoot = new THREE.Group();
  objectRoot.name = "wedding-objects";
  scene.add(objectRoot);
  const designRoot = new THREE.Group();
  designRoot.name = "editable-arrangement";
  designRoot.visible = false;
  objectRoot.add(designRoot);
  const camera = new THREE.PerspectiveCamera(
    capture?.cameraFov ?? 55,
    1,
    0.05,
    2000
  );
  function setCameraMode(mode: CameraMode) {
    if (
      !controls ||
      disposed ||
      mode === cameraMode ||
      (mode === "walk" && !capture?.walk)
    )
      return;
    controls.enableDamping = false;
    if (cameraMode === "orbit" || cameraMode === "design") controls.update();
    if (mode === "orbit" || mode === "design") {
      // Aim the orbit target along the look direction, retaining the eye position.
      const distance = THREE.MathUtils.clamp(
        camera.position.distanceTo(controls.target),
        controls.minDistance,
        controls.maxDistance
      );
      controls.target
        .copy(camera.position)
        .addScaledVector(
          camera.getWorldDirection(new THREE.Vector3()),
          distance
        );
      controls.maxPolarAngle = Math.PI - 0.05;
      controls.update();
    }
    if (mode === "walk" && walkConfig) enterWalk(camera, walkConfig);
    controls.enableDamping = true;
    cameraMode = mode;
    controls.enabled = mode === "orbit" || mode === "design";
    lookControls?.setEnabled(
      mode === "look" || mode === "fly" || mode === "walk"
    );
    design?.setEnabled(mode === "design");
    flyControls?.setEnabled(mode === "fly");
    walkControls?.setEnabled(mode === "walk");
    renderer?.domElement.setAttribute(
      "aria-label",
      mode === "design"
        ? "Design view. Press objects to select them. Drag objects to move, use the rotation ring to turn, and resize in the editing panel."
        : mode === "walk"
          ? "Bounded venue walk. Drag or arrow keys to look, W A S D to move horizontally. Approximate flat-floor collision."
          : mode === "fly"
            ? "Fly through the venue. Drag to look, W A S D to move, Q and E to descend and ascend. No collision detection."
            : mode === "look"
              ? "Look around the venue from the current position. Drag or use arrow keys to look up, down, left, or right."
              : "Orbit the venue. Drag to orbit, scroll to zoom, right-drag to pan."
    );
  }
  function look(yaw: number, pitch: number) {
    if (!disposed) lookControls?.rotate(yaw, pitch);
  }
  function orbit(radians: number) {
    if (
      !controls ||
      disposed ||
      (cameraMode !== "orbit" && cameraMode !== "design")
    )
      return;
    const offset = camera.position.clone().sub(controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), radians);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }
  function zoom(factor: number) {
    if (
      !controls ||
      disposed ||
      (cameraMode !== "orbit" && cameraMode !== "design")
    )
      return;
    const offset = camera.position.clone().sub(controls.target);
    const distance = THREE.MathUtils.clamp(
      offset.length() * factor,
      controls.minDistance,
      controls.maxDistance
    );
    offset.setLength(distance);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }
  function move(right: number, up: number, forward: number) {
    if (!disposed) {
      if (cameraMode === "walk") walkControls?.nudge(right, 0, forward);
      else flyControls?.nudge(right, up, forward);
    }
  }
  function setMoveSpeed(speed: number) {
    flyControls?.setSpeed(speed);
    walkControls?.setSpeed(speed);
  }
  function frameDinner() {
    if (!controls || disposed) return;
    const item = design?.focusPoint();
    const center: [number, number] = item
      ? [item.x, item.z]
      : (capture?.dinner?.center ?? [0, 0]);
    const floorHeight =
      (capture?.walk?.floorHeight ?? capture?.designFloor ?? 0.85) +
      (item?.y ?? 0);
    setCameraMode("design");
    flyControls?.stop();
    walkControls?.stop();
    controls.enableDamping = false;
    controls.target.set(center[0], floorHeight + 0.6, center[1]);
    const bounds = capture?.walk?.bounds;
    const offset = capture?.designCameraOffset ?? [7, 6.5, 5];
    camera.position.set(
      bounds
        ? THREE.MathUtils.clamp(
            center[0] + offset[0]!,
            bounds.minX + 0.5,
            bounds.maxX - 0.5
          )
        : center[0] + offset[0]!,
      floorHeight + offset[1]!,
      bounds
        ? THREE.MathUtils.clamp(
            center[1] + offset[2]!,
            bounds.minZ + 1,
            bounds.maxZ - 0.5
          )
        : center[1] + offset[2]!
    );
    controls.update();
    controls.enableDamping = true;
  }
  function resetView() {
    flyControls?.stop();
    walkControls?.stop();
    if (cameraMode === "walk" && walkConfig) {
      enterWalk(camera, walkConfig, true);
      return;
    }
    controls?.reset();
    camera.position.set(
      ...(capture?.cameraPosition ?? ([12, 10, 14] as [number, number, number]))
    );
    controls?.target.set(
      ...(capture?.cameraTarget ?? ([0, 0.8, 0] as [number, number, number]))
    );
    controls?.update();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    observer?.disconnect();
    renderer?.setAnimationLoop(null);
    renderer?.domElement.removeEventListener("webglcontextlost", contextLost);
    design?.dispose();
    walkControls?.dispose();
    flyControls?.dispose();
    lookControls?.dispose();
    controls?.dispose();
    captures?.dispose();
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    scene.clear();
    renderer?.dispose();
    renderer?.forceContextLoss();
    renderer?.domElement.remove();
  }
  function fail(message: string) {
    dispose();
    onStatus({ kind: "error", message });
  }
  function contextLost(event: Event) {
    event.preventDefault();
    fail(
      "The WebGL context was lost. Retry the viewer, or open the legacy reference."
    );
  }
  function mesh(
    geometry: THREE.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number
  ) {
    geometries.add(geometry);
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
    materials.add(material);
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    objectRoot.add(object);
    return object;
  }
  onStatus({
    kind: "loading",
    message: capture
      ? `Loading ${venueName} capture…`
      : "Initializing the 3D placeholder…",
  });
  try {
    scene.background = new THREE.Color("#f1e5d6");
    renderer = new THREE.WebGLRenderer({ antialias: !capture });
    captures = createCaptureLayer(renderer);
    scene.add(captures.root);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, capture ? 1.25 : 2)
    );
    renderer.domElement.setAttribute(
      "aria-label",
      capture
        ? `${venueName} Gaussian splat capture. Drag to orbit, scroll to zoom, right-drag to pan.`
        : "Interactive placeholder scene. Drag to orbit, scroll to zoom, right-drag to pan."
    );
    renderer.domElement.tabIndex = 0;
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    container.appendChild(renderer.domElement);
    controls = new OrbitControls(camera, renderer.domElement);
    lookControls = createLookControls(camera, renderer.domElement);
    flyControls = createFlyControls(camera, renderer.domElement);
    if (capture?.walk) {
      const walk = { ...capture.walk, obstacles: [...capture.walk.obstacles] };
      validateWalkConfig(walk);
      walkConfig = walk;
      walkControls = createFlyControls(camera, renderer.domElement, {
        vertical: false,
        move: (eye, right, _up, forward, distance) =>
          moveOnFloor(eye, walk, right, forward, distance),
      });
    }
    if (capture?.dinner && designOptions) {
      const baseObstacles = capture.walk?.obstacles ?? [];
      design = createDesignManager({
        scene,
        root: designRoot,
        camera,
        canvas: renderer.domElement,
        venueId: designOptions.venueId,
        initialLayout: capture.initialLayout ?? "dinner",
        dinner: capture.dinner,
        area: capture.walk?.bounds ?? {
          minX: -10,
          maxX: 8.8,
          minZ: -5,
          maxZ: 6,
        },
        obstacles: [
          ...baseObstacles,
          ...(capture.walk
            ? [
                {
                  minX: capture.walk.start[0] - 0.35,
                  maxX: capture.walk.start[0] + 0.35,
                  minZ: capture.walk.start[1] - 0.35,
                  maxZ: capture.walk.start[1] + 0.35,
                },
              ]
            : []),
        ],
        floor: capture.walk?.floorHeight ?? capture.designFloor ?? 0.85,
        onChange: designOptions.onChange,
        onNotice: designOptions.onNotice,
        onFootprints: (boxes) => {
          if (walkConfig) {
            walkConfig.obstacles = [...baseObstacles, ...boxes];
            if (cameraMode === "walk") enterWalk(camera, walkConfig);
          }
        },
        onDrag: (dragging) => {
          if (controls) {
            if (dragging) {
              controls.enableDamping = false;
              controls.update();
              controls.enableDamping = true;
            }
            controls.enabled =
              !dragging && (cameraMode === "design" || cameraMode === "orbit");
          }
        },
      });
    } else designOptions?.onChange({ items: [], selectedId: null });
    controls.enableDamping = true;
    controls.minDistance = capture ? 0.2 : 4;
    controls.maxDistance = capture
      ? Math.max(
          70,
          new THREE.Vector3(...capture.cameraPosition).distanceTo(
            new THREE.Vector3(...capture.cameraTarget)
          ) * 2
        )
      : 35;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    resetView();
    scene.add(new THREE.HemisphereLight(0xfff6e9, 0x66765b, 2.6));
    const light = new THREE.DirectionalLight(0xffefdd, 3);
    light.position.set(6, 12, 8);
    scene.add(light);
    if (!capture) {
      // Illustrative ground, tables, seats, and arch. Not a reconstruction or measured layout.
      mesh(new THREE.BoxGeometry(16, 0.2, 12), "#b2be9c", 0, -0.15, 0);
      mesh(new THREE.BoxGeometry(2, 0.03, 9), "#e6d3bb", 0, 0, 0);
      for (const x of [-4, 4])
        for (const z of [-2.5, 2.5]) {
          mesh(
            new THREE.CylinderGeometry(1.25, 1.25, 0.15, 32),
            "#eed4d5",
            x,
            1.15,
            z
          );
          mesh(
            new THREE.CylinderGeometry(0.18, 0.35, 1.1, 16),
            "#80614b",
            x,
            0.55,
            z
          );
          for (let i = 0; i < 4; i++) {
            const angle = (i * Math.PI) / 2;
            mesh(
              new THREE.BoxGeometry(0.65, 0.75, 0.65),
              "#f8f0e2",
              x + Math.cos(angle) * 1.9,
              0.38,
              z + Math.sin(angle) * 1.9
            );
          }
        }
      mesh(new THREE.BoxGeometry(0.2, 3.2, 0.25), "#80614b", -1.5, 1.6, -4);
      mesh(new THREE.BoxGeometry(0.2, 3.2, 0.25), "#80614b", 1.5, 1.6, -4);
      mesh(new THREE.BoxGeometry(3.2, 0.25, 0.3), "#b77e8e", 0, 3.2, -4);
    }
    function resize() {
      if (disposed || !renderer) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    let firstFrame = true;
    renderer.setAnimationLoop((time) => {
      if (disposed || !renderer) return;
      try {
        const delta = previousTime === null ? 0 : (time - previousTime) / 1000;
        previousTime = time;
        if (!capture || captureReady) {
          flyControls?.update(delta);
          walkControls?.update(delta);
        }
        if (cameraMode === "orbit" || cameraMode === "design")
          controls?.update();
        if (captureReady) design?.update(Math.min(delta, 0.05));
        renderer.render(scene, camera);
        if (firstFrame && (!capture || captureReady)) {
          firstFrame = false;
          onStatus({
            kind: capture ? "ready" : "placeholder",
            message: capture
              ? `${venueName} capture loaded. Choose a camera mode to explore.`
              : "Placeholder scene ready. The selected venue capture has not been loaded.",
          });
        }
      } catch {
        fail(
          "The scene could not render. Retry or check that WebGL2 is enabled."
        );
      }
    });
    if (capture) {
      void captures
        .load(capture, (message) => {
          if (!disposed) onStatus({ kind: "loading", message });
        })
        .then(() => {
          if (!disposed) {
            captureReady = true;
            designRoot.visible = true;
          }
        })
        .catch((error: unknown) => {
          if (!disposed)
            fail(
              error instanceof Error
                ? error.message
                : "The capture failed to load."
            );
        });
    }
  } catch {
    fail(
      "The 3D viewer could not initialize. This viewer requires WebGL2; try another browser or enable hardware acceleration."
    );
  }
  return {
    design: design ?? null,
    resetView,
    frameDinner,
    orbit,
    zoom,
    setCameraMode,
    look,
    move,
    setMoveSpeed,
    dispose,
  };
}
