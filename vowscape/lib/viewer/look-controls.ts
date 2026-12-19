import { Euler, MathUtils, type PerspectiveCamera } from "three";

const pitchLimit = MathUtils.degToRad(85);
// Rotate at the current position; this is not orbiting or walking.
export function rotateView(
  camera: PerspectiveCamera,
  yaw: number,
  pitch: number
) {
  const rotation = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
  rotation.y += yaw;
  rotation.x = MathUtils.clamp(rotation.x + pitch, -pitchLimit, pitchLimit);
  rotation.z = 0;
  camera.quaternion.setFromEuler(rotation);
}

export function createLookControls(
  camera: PerspectiveCamera,
  canvas: HTMLElement
) {
  const listeners = new AbortController();
  let enabled = false;
  let disposed = false;
  let pointer: { id: number; x: number; y: number } | null = null;
  function endGesture() {
    const id = pointer?.id;
    pointer = null;
    if (id !== undefined && canvas.hasPointerCapture(id))
      canvas.releasePointerCapture(id);
  }
  function setEnabled(value: boolean) {
    enabled = value && !disposed;
    if (!value) endGesture();
  }
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (!enabled || event.button !== 0 || pointer) return;
      event.preventDefault();
      canvas.focus({ preventScroll: true });
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    },
    { signal: listeners.signal }
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!enabled || !pointer || pointer.id !== event.pointerId) return;
      rotateView(
        camera,
        -(event.clientX - pointer.x) * 0.003,
        -(event.clientY - pointer.y) * 0.003
      );
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    },
    { signal: listeners.signal }
  );
  for (const name of [
    "pointerup",
    "pointercancel",
    "lostpointercapture",
  ] as const) {
    canvas.addEventListener(
      name,
      (event) => {
        if (pointer?.id === event.pointerId) endGesture();
      },
      { signal: listeners.signal }
    );
  }
  canvas.addEventListener(
    "keydown",
    (event) => {
      if (!enabled) return;
      const step = MathUtils.degToRad(5);
      const deltas: Record<string, [number, number]> = {
        ArrowLeft: [step, 0],
        ArrowRight: [-step, 0],
        ArrowUp: [0, step],
        ArrowDown: [0, -step],
      };
      const delta = deltas[event.key];
      if (!delta) return;
      event.preventDefault();
      rotateView(camera, ...delta);
    },
    { signal: listeners.signal }
  );
  return {
    setEnabled,
    rotate: (yaw: number, pitch: number) => {
      if (enabled) rotateView(camera, yaw, pitch);
    },
    dispose: () => {
      setEnabled(false);
      disposed = true;
      listeners.abort();
    },
  };
}
