import * as THREE from "three";
import { createCaptureLayer } from "./capture-layer";
import type { CaptureConfig } from "./capture-config";

/** Decode and draw an imported capture before reporting that the import succeeded. */
export async function verifyImportedCapture(
  file: Blob,
  config: CaptureConfig,
  signal: AbortSignal
) {
  signal.throwIfAborted();
  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setSize(320, 240, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    config.cameraFov ?? 55,
    4 / 3,
    0.1,
    10000
  );
  camera.position.set(...config.cameraPosition);
  camera.lookAt(...config.cameraTarget);
  camera.updateMatrixWorld();
  const layer = createCaptureLayer(renderer);
  scene.add(layer.root);
  let frame = 0;
  let stopped = false;
  let rejectAbort: ((reason: Error) => void) | undefined;
  const aborted = new Promise<never>((_, reject) => {
    rejectAbort = reject;
  });
  const abort = () =>
    rejectAbort?.(new Error("Scene verification was cancelled."));
  signal.addEventListener("abort", abort, { once: true });
  let rejectRender: ((reason: Error) => void) | undefined;
  const renderFailure = new Promise<never>((_, reject) => {
    rejectRender = reject;
  });
  const timeout = setTimeout(
    () =>
      rejectRender?.(
        new Error(
          "The scene did not finish loading. Check the capture and camera settings, then try again."
        )
      ),
    45000
  );
  const draw = () => {
    if (stopped) return;
    try {
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    } catch {
      rejectRender?.(
        new Error(
          "The scene could not render. Check WebGL support and try again."
        )
      );
    }
  };
  try {
    await Promise.race([
      layer.load(config, () => {}, file),
      aborted,
      renderFailure,
    ]);
    signal.throwIfAborted();
    draw();
    await Promise.race([layer.waitForRender(30000), aborted, renderFailure]);
    signal.throwIfAborted();
  } finally {
    stopped = true;
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    signal.removeEventListener("abort", abort);
    layer.dispose();
    renderer.dispose();
  }
}
