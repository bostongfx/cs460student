import { resolveSupports, snapToSupport } from "./support-surfaces";
import * as THREE from "three";
import {
  createDesignAids,
  DEFAULT_DESIGN_AIDS,
  snapTransform,
  type DesignAids,
} from "./design-aids";
import type { GuestSettings } from "./skinned-guest";
import {
  TransformControls,
  TransformControlsGizmo,
} from "three/addons/controls/TransformControls.js";
import { createDesignObject } from "./design-factory";
import { canPlace, itemFootprints, type DesignArea } from "./design-placement";
import {
  parseLayout,
  validObjectScale,
  type DesignItem,
  type DesignKind,
  type DesignResult,
  type DesignSnapshot,
  type LayoutDocument,
} from "./design-schema";
import type { DinnerConfig, FurnitureFootprint } from "./dinner-layout";

export function createDesignManager(options: {
  scene: THREE.Scene;
  root: THREE.Group;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
  venueId: string;
  initialLayout?: "empty" | "dinner";
  dinner: DinnerConfig;
  area: DesignArea;
  obstacles: readonly FurnitureFootprint[];
  floor: number;
  onChange: (snapshot: DesignSnapshot) => void;
  onFootprints: (boxes: FurnitureFootprint[]) => void;
  onDrag: (dragging: boolean) => void;
  onNotice: (message: string) => void;
}) {
  let items: DesignItem[] = [];
  let selectedId: string | null = null;
  let enabled = false;
  let disposed = false;
  let invalidDrag = false;
  let transformMode: "translate" | "rotate" = "translate";
  const objects = new Map<string, ReturnType<typeof createDesignObject>>();
  const controls = new TransformControls(options.camera, options.canvas);
  controls.setSize(0.8);
  const gizmo = controls
    .getHelper()
    .children.find(
      (child): child is TransformControlsGizmo =>
        child instanceof TransformControlsGizmo
    );
  const rotationRing = gizmo?.gizmo.rotate.children.find(
    (child): child is THREE.Mesh =>
      child.name === "Y" && child instanceof THREE.Mesh
  );
  if (rotationRing) {
    rotationRing.geometry.dispose();
    rotationRing.geometry = new THREE.TorusGeometry(0.5, 0.0075, 6, 128);
    rotationRing.geometry.rotateX(Math.PI / 2);
  }
  let aids: DesignAids = { ...DEFAULT_DESIGN_AIDS };
  const placementAids = createDesignAids(
    options.scene,
    options.area,
    options.floor
  );
  function updateAids() {
    placementAids.update(enabled, aids);
  }
  options.scene.add(controls.getHelper());
  controls.enabled = false;
  const outline = new THREE.BoxHelper(new THREE.Group(), 0xb46683);
  outline.visible = false;
  outline.material.depthTest = false;
  outline.material.depthWrite = false;
  options.scene.add(outline);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const viewFrustum = new THREE.Frustum();
  const viewProjection = new THREE.Matrix4();
  const listeners = new AbortController();
  let down: { x: number; y: number; dragged: boolean } | null = null;
  const seed = (): DesignItem[] =>
    options.initialLayout === "empty"
      ? []
      : [
          {
            id: "dinner-default",
            kind: "dinner",
            x: options.dinner.center[0],
            z: options.dinner.center[1],
            yaw: 0,
            dancing: true,
          },
        ];
  const failure = (message: string): DesignResult => ({ ok: false, message });
  function emit() {
    updateAids();
    options.onFootprints(
      items.flatMap((item) => itemFootprints(item, options.dinner))
    );
    options.onChange({
      items: items.map((item) => ({
        ...item,
        ...(item.guest ? { guest: { ...item.guest } } : {}),
        ...(item.support ? { support: { ...item.support } } : {}),
      })),
      selectedId,
    });
  }
  function apply(item: DesignItem) {
    const object = objects.get(item.id);
    if (!object) return;
    if ("configure" in object && typeof object.configure === "function")
      object.configure(item.guest ?? {});
    object.root.scale.setScalar(item.scale ?? 1);
    object.root.position.set(item.x, options.floor + (item.y ?? 0), item.z);
    object.root.rotation.set(0, item.yaw, 0);
    object.root.updateMatrixWorld(true);
    if (selectedId === item.id) {
      outline.setFromObject(object.root);
      outline.visible = enabled;
    }
  }
  function select(id: string | null) {
    items.forEach(apply);
    selectedId = id && objects.has(id) ? id : null;
    const object = selectedId ? objects.get(selectedId) : undefined;
    if (object && enabled) {
      if (transformMode === "rotate") controls.attach(object.root);
      else controls.detach();
      outline.setFromObject(object.root);
      outline.visible = true;
    } else {
      controls.detach();
      outline.visible = false;
    }
    emit();
  }
  function build(item: DesignItem) {
    const object = createDesignObject(item.kind, options.dinner, {
      onNotice: (message) => {
        if (!disposed) options.onNotice(message);
      },
      onReady: () => {
        const current = items.find((entry) => entry.id === item.id);
        if (!disposed && current) apply(current);
      },
    });
    object.root.userData.designId = item.id;
    objects.set(item.id, object);
    options.root.add(object.root);
    apply(item);
  }
  function setTransformMode(mode: "translate" | "rotate") {
    finishRotationGesture(true);
    finishDirectDrag();
    transformMode = mode;
    controls.setMode(mode);
    controls.showX = mode === "translate";
    controls.showZ = mode === "translate";
    controls.showY = true;
    if (selectedId) select(selectedId);
  }
  function commit(candidate: DesignItem): DesignResult {
    const previous = items.find((item) => item.id === candidate.id);
    candidate = snapToSupport(previous, candidate, items, options.dinner);
    let next: DesignItem[];
    try {
      next = resolveSupports(
        items.map((item) => (item.id === candidate.id ? candidate : item)),
        options.dinner
      );
    } catch (error) {
      return failure(
        error instanceof Error ? error.message : "Invalid tabletop placement."
      );
    }
    if (
      !next.every((item) =>
        canPlace(item, next, options.dinner, options.area, options.obstacles)
      )
    )
      return failure(
        "Keep objects inside the venue, on the tabletop, and clear of other decorations."
      );
    items = next;
    items.forEach(apply);
    emit();
    return { ok: true };
  }
  function replace(value: unknown): DesignResult {
    let document: LayoutDocument;
    try {
      document = parseLayout(value, options.venueId);
      document.items = resolveSupports(document.items, options.dinner);
    } catch (error) {
      return failure(
        error instanceof Error ? error.message : "Invalid layout."
      );
    }
    if (
      !document.items.every((item) =>
        canPlace(
          item,
          document.items,
          options.dinner,
          options.area,
          options.obstacles
        )
      )
    )
      return failure(
        "The layout has overlapping objects or objects outside this venue's placement area. Your current layout was kept."
      );
    // Build replacements first so a failed allocation cannot erase the current layout.
    const replacements = new Map<
      string,
      ReturnType<typeof createDesignObject>
    >();
    try {
      for (const item of document.items)
        replacements.set(
          item.id,
          createDesignObject(item.kind, options.dinner)
        );
    } catch {
      replacements.forEach((object) => object.dispose());
      return failure(
        "The layout could not be built. Your current arrangement was kept."
      );
    }
    controls.detach();
    objects.forEach((object) => object.dispose());
    objects.clear();
    items = document.items.map((item) => ({
      ...item,
      ...(item.guest ? { guest: { ...item.guest } } : {}),
      ...(item.support ? { support: { ...item.support } } : {}),
    }));
    selectedId = null;
    for (const item of items) {
      const object = replacements.get(item.id)!;
      object.root.userData.designId = item.id;
      objects.set(item.id, object);
      options.root.add(object.root);
      apply(item);
    }
    outline.visible = false;
    select(items[0]?.id ?? null);
    return { ok: true };
  }
  function add(
    kind: DesignKind,
    template?: DesignItem,
    guestSettings?: GuestSettings
  ): DesignResult {
    if (disposed) return failure("The scene is no longer available.");
    if (items.length >= 40)
      return failure(
        "This prototype supports up to 40 grouped objects per layout."
      );
    const id = crypto.randomUUID();
    const preferred: [number, number][] = template
      ? [
          ...(template.support
            ? ([
                [template.x + 1, template.z],
                [template.x - 1, template.z],
                [template.x + 2, template.z],
                [template.x - 2, template.z],
              ] as [number, number][])
            : []),
          [template.x, template.z + 3.4],
          [template.x, template.z - 3.4],
        ]
      : kind === "dinner"
        ? [
            options.dinner.center,
            [options.dinner.center[0], -3.4],
            [options.dinner.center[0], 3.4],
          ]
        : [
            [-3, 3.8],
            [0, 3.8],
            [3, 3.8],
            [-6, -3.4],
            [0, -3.4],
            [6, -3.4],
          ];
    for (let z = options.area.minZ + 1; z < options.area.maxZ - 1; z += 0.8)
      for (let x = options.area.minX + 1; x < options.area.maxX - 1; x += 0.8)
        preferred.push([x, z]);
    for (const [x, z] of preferred) {
      let item: DesignItem = {
        id,
        kind,
        x,
        z,
        ...(template?.y !== undefined ? { y: template.y } : {}),
        yaw: template?.yaw ?? 0,
        ...(template?.scale !== undefined ? { scale: template.scale } : {}),
        dancing: template?.dancing ?? kind !== "guest",
        ...(kind === "guest"
          ? {
              guest: {
                motion: "dance" as const,
                speed: 1,
                outfit: "#6f875d",
                skeleton: false,
                ...template?.guest,
                ...guestSettings,
              },
            }
          : {}),
      };
      item = snapToSupport(undefined, item, items, options.dinner);
      if (
        template?.support &&
        item.support?.tableId !== template.support.tableId
      )
        continue;
      if (
        canPlace(item, items, options.dinner, options.area, options.obstacles)
      ) {
        try {
          build(item);
        } catch {
          return failure("The object could not be created.");
        }
        items.push(item);
        select(id);
        return { ok: true };
      }
    }
    return failure(
      "There isn't a clear space for that object. Move or remove another object first."
    );
  }
  controls.addEventListener("dragging-changed", (event) => {
    if (down && event.value) down.dragged = true;
    options.onDrag(Boolean(event.value));
    if (!event.value && invalidDrag) {
      options.onNotice(
        "That move was blocked by another object or the venue boundary."
      );
      invalidDrag = false;
    }
  });
  controls.addEventListener("objectChange", () => {
    const item = items.find((item) => item.id === selectedId);
    const root = controls.object;
    if (!item || !root) return;
    const result = commit(
      snapTransform(
        item,
        {
          ...item,
          x: root.position.x,
          y: Math.max(0, root.position.y - options.floor),
          z: root.position.z,
          yaw: root.rotation.y,
        },
        aids
      )
    );
    if (!result.ok) {
      invalidDrag = true;
      apply(item);
    }
  });
  // Intercept object gestures before camera controls receive pointerdown.
  let directDrag: {
    pointerId: number;
    item: DesignItem;
    originalItems: DesignItem[];
    plane: THREE.Plane;
    grab: THREE.Vector3;
    x: number;
    y: number;
    moved: boolean;
  } | null = null;
  let rotationGesture: { pointerId: number; rotating: boolean } | null = null;
  function controlPointer(event: PointerEvent) {
    aim(event);
    return {
      x: pointer.x,
      y: pointer.y,
      button: event.type === "pointermove" ? -1 : 0,
    } as PointerEvent;
  }
  function finishRotationGesture(cancel = false) {
    const gesture = rotationGesture;
    if (!gesture) return;
    rotationGesture = null;
    if (gesture.rotating) {
      if (cancel) controls.reset();
      controls.pointerUp({ button: 0 } as PointerEvent);
    } else options.onDrag(false);
    if (options.canvas.hasPointerCapture(gesture.pointerId))
      options.canvas.releasePointerCapture(gesture.pointerId);
  }
  const previousCursor = options.canvas.style.cursor;
  function aim(event: PointerEvent) {
    const rect = options.canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    options.root.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, options.camera);
  }
  function hitObject(event: PointerEvent) {
    aim(event);
    const hit = raycaster.intersectObjects(
      [...objects.values()].map((object) => object.root),
      true
    )[0];
    let object: THREE.Object3D | null = hit?.object ?? null;
    while (object && !object.userData.designId) object = object.parent;
    return { id: object?.userData.designId as string | undefined, hit };
  }
  function finishDirectDrag(cancel = false) {
    const drag = directDrag;
    if (!drag) return;
    directDrag = null;
    if (cancel && drag.moved) {
      // Restore the original transform and any decorations carried by a table.
      items = drag.originalItems;
      items.forEach(apply);
      emit();
    } else if (drag.moved) {
      const current = items.find((item) => item.id === drag.item.id);
      if (current) {
        const result = commit(snapTransform(drag.item, current, aids));
        if (!result.ok) invalidDrag = true;
      }
    }
    if (options.canvas.hasPointerCapture(drag.pointerId))
      options.canvas.releasePointerCapture(drag.pointerId);
    options.canvas.style.cursor = previousCursor;
    options.onDrag(false);
    if (invalidDrag && !cancel)
      options.onNotice(
        "That move was blocked by another object or the venue boundary."
      );
    invalidDrag = false;
  }
  options.canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (!enabled || event.button !== 0 || directDrag) return;
      down = { x: event.clientX, y: event.clientY, dragged: controls.dragging };
      if (rotationGesture) {
        event.stopImmediatePropagation();
        return;
      }
      if (transformMode === "rotate") {
        const point = controlPointer(event);
        controls.getHelper().updateMatrixWorld(true);
        controls.pointerHover(point);
        const rotating = controls.axis === "Y";
        const { id } = rotating ? { id: undefined } : hitObject(event);
        if (!rotating && !id) return;
        down = null;
        rotationGesture = { pointerId: event.pointerId, rotating };
        if (rotating) controls.pointerDown(point);
        else {
          select(id!);
          options.onDrag(true);
        }
        options.canvas.setPointerCapture(event.pointerId);
        event.stopImmediatePropagation();
        return;
      }
      const { id, hit } = hitObject(event);
      const item = items.find((entry) => entry.id === id);
      if (!item || !hit) return;
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -hit.point.y);
      const grab = raycaster.ray.intersectPlane(plane, new THREE.Vector3());
      if (!grab) return;
      select(item.id);
      directDrag = {
        pointerId: event.pointerId,
        item,
        originalItems: items,
        plane,
        grab,
        x: event.clientX,
        y: event.clientY,
        moved: false,
      };
      down = null;
      invalidDrag = false;
      options.onDrag(true);
      options.canvas.setPointerCapture(event.pointerId);
      event.stopImmediatePropagation();
    },
    { capture: true, signal: listeners.signal }
  );
  options.canvas.addEventListener(
    "pointermove",
    (event) => {
      if (rotationGesture?.pointerId === event.pointerId) {
        event.stopImmediatePropagation();
        if (rotationGesture.rotating)
          controls.pointerMove(controlPointer(event));
        return;
      }
      const drag = directDrag;
      if (!drag || drag.pointerId !== event.pointerId) return;
      event.stopImmediatePropagation();
      if (
        !drag.moved &&
        Math.hypot(event.clientX - drag.x, event.clientY - drag.y) <= 5
      )
        return;
      aim(event);
      const point = raycaster.ray.intersectPlane(
        drag.plane,
        new THREE.Vector3()
      );
      if (!point) return;
      drag.moved = true;
      options.canvas.style.cursor = "grabbing";
      const current = items.find((item) => item.id === drag.item.id);
      if (!current) return;
      const result = commit({
        ...current,
        x: drag.item.x + point.x - drag.grab.x,
        z: drag.item.z + point.z - drag.grab.z,
      });
      invalidDrag = !result.ok;
    },
    { capture: true, signal: listeners.signal }
  );
  options.canvas.addEventListener(
    "pointerup",
    (event) => {
      if (rotationGesture?.pointerId === event.pointerId) {
        event.stopImmediatePropagation();
        finishRotationGesture();
        return;
      }
      if (directDrag?.pointerId === event.pointerId) {
        event.stopImmediatePropagation();
        finishDirectDrag();
        return;
      }
      const start = down;
      down = null;
      if (
        !enabled ||
        !start ||
        start.dragged ||
        Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5
      )
        return;
      select(hitObject(event).id ?? null);
    },
    { capture: true, signal: listeners.signal }
  );
  for (const type of ["pointercancel", "lostpointercapture"] as const) {
    options.canvas.addEventListener(
      type,
      (event) => {
        if (rotationGesture?.pointerId === event.pointerId)
          finishRotationGesture(true);
        if (directDrag?.pointerId === event.pointerId) finishDirectDrag(true);
        down = null;
      },
      { signal: listeners.signal }
    );
  }
  const initial = replace({
    version: 1,
    venueId: options.venueId,
    items: seed(),
  });
  if (!initial.ok) throw new Error(initial.message);
  return {
    add,
    select,
    setEnabled(value: boolean) {
      finishRotationGesture(true);
      finishDirectDrag(true);
      enabled = value && !disposed;
      controls.enabled = enabled;
      updateAids();
      if (enabled && selectedId) select(selectedId);
      else {
        controls.detach();
        outline.visible = false;
      }
    },
    setTransformMode,
    setAids(value: DesignAids) {
      aids = { ...value };
      updateAids();
    },
    transform(x: number, z: number, yaw: number, y?: number): DesignResult {
      const item = items.find((item) => item.id === selectedId);
      if (!item) return failure("Select an object first.");
      if (
        ![x, z, yaw, y ?? item.y ?? 0].every(Number.isFinite) ||
        (y ?? item.y ?? 0) < 0
      )
        return failure(
          "Enter finite position and rotation values, with height at or above the floor."
        );
      return commit(
        snapTransform(
          item,
          { ...item, x, z, yaw, ...(y !== undefined ? { y } : {}) },
          aids
        )
      );
    },
    duplicate(): DesignResult {
      const item = items.find((item) => item.id === selectedId);
      if (!item) return failure("Select an object first.");
      const decorations = items.filter(
        (child) => child.support?.tableId === item.id
      );
      if (!decorations.length) return add(item.kind, item);
      if (items.length + decorations.length + 1 > 40)
        return failure(
          "There is not enough room in the 40-object limit to duplicate this table and its decorations."
        );
      const before = items.slice();
      const result = add(item.kind, item);
      if (!result.ok) return result;
      const tableId = selectedId!;
      const copies = decorations.map((child) => ({
        ...child,
        id: crypto.randomUUID(),
        support: { ...child.support!, tableId },
      }));
      const next = resolveSupports([...items, ...copies], options.dinner);
      const rollback = () => {
        for (const id of [tableId, ...copies.map((child) => child.id)]) {
          objects.get(id)?.dispose();
          objects.delete(id);
        }
        items = before;
        select(item.id);
      };
      if (
        !next.every((child) =>
          canPlace(child, next, options.dinner, options.area, options.obstacles)
        )
      ) {
        rollback();
        return failure(
          "There is no clear space for the duplicated table and decorations."
        );
      }
      try {
        for (const copy of next.filter((child) =>
          copies.some((value) => value.id === child.id)
        ))
          build(copy);
      } catch {
        rollback();
        return failure("The decorated table could not be duplicated.");
      }
      items = next;
      select(tableId);
      return { ok: true };
    },
    remove(): DesignResult {
      if (!selectedId) return failure("Select an object first.");
      const id = selectedId;
      controls.detach();
      const removed = new Set(
        items
          .filter((item) => item.id === id || item.support?.tableId === id)
          .map((item) => item.id)
      );
      for (const removedId of removed) {
        objects.get(removedId)?.dispose();
        objects.delete(removedId);
      }
      items = items.filter((item) => !removed.has(item.id));
      select(null);
      return { ok: true };
    },
    previewSize(scale: number) {
      const item = items.find((item) => item.id === selectedId);
      if (!item || !validObjectScale(scale)) return;
      // Preview is visual only; saved transforms and collision bounds stay committed.
      resolveSupports(
        items.map((entry) =>
          entry.id === item.id ? { ...item, scale } : entry
        ),
        options.dinner,
        false
      ).forEach(apply);
    },
    resize(scale: number): DesignResult {
      const item = items.find((item) => item.id === selectedId);
      if (!item) return failure("Select an object to resize it.");
      if (!validObjectScale(scale))
        return failure("Enter a size between 10% and 300%.");
      const result = commit({ ...item, scale });
      if (!result.ok) {
        items.forEach(apply);
        return failure(
          `Size kept at ${Math.round((item.scale ?? 1) * 100)}%. That size would overlap another object, cross the venue boundary, or extend beyond the tabletop. Move the object to a clearer space or choose a smaller size.`
        );
      }
      return result;
    },
    toggleDance(): DesignResult {
      const item = items.find((item) => item.id === selectedId);
      if (!item || item.kind !== "guest")
        return failure("Select a guest first.");
      item.dancing = !item.dancing;
      emit();
      return { ok: true };
    },
    configureGuest(settings: GuestSettings): DesignResult {
      const item = items.find((item) => item.id === selectedId);
      if (!item || item.kind !== "guest")
        return failure("Select a guest first.");
      const candidate = { ...item, guest: { ...item.guest, ...settings } };
      try {
        parseLayout(
          { version: 1, venueId: options.venueId, items: [candidate] },
          options.venueId
        );
      } catch {
        return failure("Invalid guest animation settings.");
      }
      item.guest = candidate.guest;
      apply(item);
      emit();
      return { ok: true };
    },
    restore(): DesignResult {
      return replace({ version: 1, venueId: options.venueId, items: seed() });
    },
    replace,
    export(): LayoutDocument {
      return {
        version: 1,
        venueId: options.venueId,
        items: items.map((item) => ({
          ...item,
          ...(item.guest ? { guest: { ...item.guest } } : {}),
          ...(item.support ? { support: { ...item.support } } : {}),
        })),
      };
    },
    footprints() {
      return items.flatMap((item) => itemFootprints(item, options.dinner));
    },
    update(delta: number) {
      options.camera.updateWorldMatrix(true, false);
      viewProjection.multiplyMatrices(
        options.camera.projectionMatrix,
        options.camera.matrixWorldInverse
      );
      viewFrustum.setFromProjectionMatrix(viewProjection);
      for (const item of items) {
        const object = objects.get(item.id);
        if (!object) continue;
        if (
          "updateVisibility" in object &&
          !object.updateVisibility(viewFrustum)
        )
          continue;
        object.update(delta, item.dancing);
      }
    },
    selected() {
      return items.find((item) => item.id === selectedId);
    },
    focusPoint() {
      const selected = items.find((item) => item.id === selectedId);
      const dinner = items.find((item) => item.kind === "dinner");
      return selected ?? dinner ?? items[0];
    },
    dispose() {
      if (disposed) return;
      finishRotationGesture(true);
      finishDirectDrag(true);
      disposed = true;
      listeners.abort();
      controls.detach();
      controls.dispose();
      controls.getHelper().removeFromParent();
      placementAids.dispose();
      outline.removeFromParent();
      outline.geometry.dispose();
      outline.material.dispose();
      objects.forEach((object) => object.dispose());
      objects.clear();
    },
  };
}
export type DesignManager = ReturnType<typeof createDesignManager>;
