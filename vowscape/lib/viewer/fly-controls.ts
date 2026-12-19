import { Vector3, MathUtils, type PerspectiveCamera } from "three";

export function moveCamera(
  camera: PerspectiveCamera,
  right: number,
  up: number,
  forward: number,
  distance: number
) {
  const direction = new Vector3(right, 0, -forward).applyQuaternion(
    camera.quaternion
  );
  direction.y += up;
  if (direction.lengthSq() > 0)
    camera.position.addScaledVector(direction.normalize(), distance);
}

// Input is scoped to the focused canvas. This mode deliberately has no collision.
export function createFlyControls(
  camera: PerspectiveCamera,
  canvas: HTMLElement,
  options: { move?: typeof moveCamera; vertical?: boolean } = {}
) {
  const move = options.move ?? moveCamera;
  const listeners = new AbortController();
  const pressed = new Set<string>();
  let enabled = false;
  let disposed = false;
  let speed = 3;
  const movementKeys = new Set(
    options.vertical === false
      ? ["w", "a", "s", "d"]
      : ["w", "a", "s", "d", "q", "e"]
  );
  const stop = () => pressed.clear();
  canvas.addEventListener(
    "keydown",
    (event) => {
      const key = event.key.toLowerCase();
      if (
        !enabled ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        !movementKeys.has(key)
      )
        return;
      event.preventDefault();
      pressed.add(key);
    },
    { signal: listeners.signal }
  );
  canvas.addEventListener(
    "keyup",
    (event) => pressed.delete(event.key.toLowerCase()),
    { signal: listeners.signal }
  );
  canvas.addEventListener("blur", stop, { signal: listeners.signal });
  // ownerDocument is absent in the lightweight unit-test canvas.
  canvas.ownerDocument?.defaultView?.addEventListener("blur", stop, {
    signal: listeners.signal,
  });
  canvas.ownerDocument?.addEventListener("visibilitychange", stop, {
    signal: listeners.signal,
  });
  return {
    setEnabled(value: boolean) {
      enabled = value && !disposed;
      stop();
    },
    setSpeed(value: number) {
      if (Number.isFinite(value)) speed = MathUtils.clamp(value, 0.5, 12);
    },
    stop,
    update(delta: number) {
      if (!enabled) return;
      const axis = (positive: string, negative: string) =>
        Number(pressed.has(positive)) - Number(pressed.has(negative));
      move(
        camera,
        axis("d", "a"),
        options.vertical === false ? 0 : axis("e", "q"),
        axis("w", "s"),
        speed * MathUtils.clamp(delta, 0, 0.05)
      );
    },
    nudge(right: number, up: number, forward: number) {
      if (enabled) move(camera, right, up, forward, speed * 0.25);
    },
    dispose() {
      enabled = false;
      disposed = true;
      stop();
      listeners.abort();
    },
  };
}
