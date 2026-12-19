"use client";
import { assetPath } from "@/lib/asset-path";
import { AnimatedArrowLink } from "@/components/animated-arrow-link";
import { MovableSceneNavbar } from "./movable-scene-navbar";
import { CameraToolbar, type CameraPanel } from "./camera-toolbar";
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group";
import { DEFAULT_DESIGN_AIDS, type DesignAids } from "@/lib/viewer/design-aids";
import {
  DesignTools,
  type DesignCommand,
  type DesignNotice,
} from "./design-tools";
import type {
  DesignSnapshot,
  DesignResult,
  LayoutDocument,
} from "@/lib/viewer/design-schema";
import { saveLayout, loadLayout } from "@/lib/viewer/layout-storage";
import type { CaptureConfig } from "@/lib/viewer/capture-config";
import { useEffect, useRef, useState } from "react";
import {
  createVenueScene,
  type CameraMode,
  type VenueScene,
  type ViewerStatus,
} from "@/lib/viewer/scene";
export default function VenueViewer({
  venueId,
  venueName,
  capture,
}: {
  venueId: string;
  venueName: string;
  capture: CaptureConfig | null;
}) {
  const host = useRef<HTMLDivElement>(null);
  const designTrigger = useRef<HTMLButtonElement>(null);
  const scene = useRef<VenueScene | null>(null);
  // A scene owns imperative object handlers. Rebuild it when its factory changes,
  // retaining unsaved edits instead of loading an older saved layout on refresh.
  const retainedLayout = useRef<{
    document: LayoutDocument;
    selectedId: string | null;
  } | null>(null);
  const modeRef = useRef<CameraMode>(capture?.walk ? "walk" : "orbit");
  const [cameraMode, setCameraMode] = useState<CameraMode>(
    capture?.walk ? "walk" : "orbit"
  );
  const [toolsOpen, setToolsOpen] = useState(false);
  const [cameraPanel, setCameraPanel] = useState<CameraPanel>(null);
  const exploreMode = useRef<CameraMode>(capture?.walk ? "walk" : "orbit");
  const [aids, setAids] = useState<DesignAids>({ ...DEFAULT_DESIGN_AIDS });
  const aidsRef = useRef(aids);
  const speedRef = useRef(3);
  const [moveSpeed, setMoveSpeed] = useState(3);
  const [designSnapshot, setDesignSnapshot] = useState<DesignSnapshot>({
    items: [],
    selectedId: null,
  });
  const [notice, setNotice] = useState<DesignNotice>(null);
  const [storageBusy, setStorageBusy] = useState(false);
  const [transformMode, setTransformMode] = useState<"translate" | "rotate">(
    "translate"
  );
  const transformModeRef = useRef<"translate" | "rotate">("translate");
  const [fallback, setFallback] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<ViewerStatus>({
    kind: "loading",
    message: "Loading 3D viewer…",
  });
  const sceneFactory = createVenueScene;
  useEffect(() => {
    if (!host.current) return;
    const instance = sceneFactory(
      host.current,
      setStatus,
      fallback ? null : capture,
      {
        venueId,
        venueName,
        onChange: setDesignSnapshot,
        onNotice: (message) => setNotice({ kind: "error", message }),
      }
    );
    let active = true;
    scene.current = instance;
    instance.setCameraMode(modeRef.current);
    instance.setMoveSpeed(speedRef.current);
    instance.design?.setTransformMode(transformModeRef.current);
    instance.design?.setAids(aidsRef.current);
    const retained = retainedLayout.current;
    const starter = retained?.document.items[0];
    // Older live scenes may retain their implicit starter table across a code refresh.
    // Prefer browser storage in that case; a deliberately saved table still restores.
    const retainedStarter =
      capture?.initialLayout === "empty" &&
      retained?.document.items.length === 1 &&
      starter?.id === "dinner-default" &&
      starter.kind === "dinner" &&
      starter.x === capture.dinner?.center[0] &&
      starter.z === capture.dinner?.center[1] &&
      starter.yaw === 0 &&
      (starter.y ?? 0) === 0 &&
      (starter.scale ?? 1) === 1;
    if (
      instance.design &&
      retained?.document.venueId === venueId &&
      !retainedStarter
    ) {
      const result = instance.design.replace(retained.document);
      if (result.ok) instance.design.select(retained.selectedId);
      else setNotice({ kind: "error", message: result.message });
    } else if (instance.design) {
      void loadLayout(venueId)
        .then((document) => {
          if (!active || !document || !instance.design) return;
          const result = instance.design.replace(document);
          if (!result.ok) setNotice({ kind: "error", message: result.message });
        })
        .catch((error: unknown) => {
          if (active)
            setNotice({
              kind: "error",
              message:
                error instanceof Error
                  ? error.message
                  : "Saved layout could not be read.",
            });
        });
    }
    return () => {
      active = false;
      if (instance.design)
        retainedLayout.current = {
          document: instance.design.export(),
          selectedId: instance.design.selected()?.id ?? null,
        };
      instance.dispose();
      scene.current = null;
    };
  }, [attempt, capture, fallback, venueId, venueName, sceneFactory]);
  function enterExplore() {
    const mode = fallback ? "orbit" : exploreMode.current;
    modeRef.current = mode;
    setCameraMode(mode);
    scene.current?.setCameraMode(mode);
    setToolsOpen(false);
  }
  function enterDesign(openTools = true) {
    if (modeRef.current !== "design") exploreMode.current = modeRef.current;
    if (openTools) setToolsOpen(true);
    modeRef.current = "design";
    setCameraMode("design");
    scene.current?.setCameraMode("design");
  }
  function report(result: DesignResult) {
    if (!result.ok) setNotice({ kind: "error", message: result.message });
  }
  async function handleDesignCommand(command: DesignCommand) {
    const manager = scene.current?.design;
    if (!manager || status.kind !== "ready" || storageBusy) return;
    setNotice(null);
    if (command.type === "save" || command.type === "load") {
      setStorageBusy(true);
      try {
        if (command.type === "save") {
          await saveLayout(manager.export());
          if (scene.current?.design === manager)
            setNotice({
              kind: "info",
              message:
                "Layout saved in this browser. Export JSON for a transferable backup.",
            });
        } else {
          const document = await loadLayout(venueId);
          if (scene.current?.design !== manager) return;
          if (!document) {
            setNotice({
              kind: "info",
              message: "There is no saved layout for this environment yet.",
            });
            return;
          }
          const result = manager.replace(document);
          report(result);
          if (result.ok)
            setNotice({ kind: "info", message: "Saved layout loaded." });
        }
      } catch (error: unknown) {
        if (scene.current?.design === manager)
          setNotice({
            kind: "error",
            message:
              error instanceof Error
                ? error.message
                : "Browser storage failed.",
          });
      } finally {
        setStorageBusy(false);
      }
      return;
    }
    if (command.type === "export") {
      const blob = new Blob([JSON.stringify(manager.export(), null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `vowscape-${venueId}-layout.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    enterDesign(false);
    switch (command.type) {
      case "aids":
        aidsRef.current = command.settings;
        setAids(command.settings);
        manager.setAids(command.settings);
        break;
      case "add": {
        const result = manager.add(command.kind, undefined, command.guest);
        report(result);
        if (result.ok) scene.current?.frameDinner();
        break;
      }
      case "select":
        manager.select(command.id);
        break;
      case "restore":
        report(manager.restore());
        break;
      case "handles":
        transformModeRef.current = command.mode;
        setTransformMode(command.mode);
        manager.setTransformMode(command.mode);
        break;
      case "resize-preview":
        manager.previewSize(command.scale);
        break;
      case "resize":
        report(manager.resize(command.scale));
        break;
      case "transform":
        report(manager.transform(command.x, command.z, command.yaw, command.y));
        break;
      case "nudge": {
        const selected = manager.selected();
        if (selected)
          report(
            manager.transform(
              selected.x + command.dx,
              selected.z + command.dz,
              selected.yaw + command.yaw,
              (selected.y ?? 0) + (command.dy ?? 0)
            )
          );
        break;
      }
      case "duplicate":
        report(manager.duplicate());
        break;
      case "delete":
        report(manager.remove());
        break;
      case "guest-settings":
        report(manager.configureGuest(command.settings));
        break;
      case "dance":
        report(manager.toggleDance());
        break;
      case "import":
        report(manager.replace(command.document));
        break;
    }
  }
  return (
    <div
      className="workspace editor-workspace immersive-workspace"
      data-design-open={toolsOpen}
    >
      <div
        className="viewer-stage"
        ref={host}
        aria-busy={status.kind === "loading"}
      />
      <MovableSceneNavbar
        panelOpen={toolsOpen}
        onMoveStart={() => setCameraPanel(null)}
      >
        <AnimatedArrowLink
          href={assetPath("/venues/")}
          className="button scene-venues-button"
          back
          native
        >
          Venues
        </AnimatedArrowLink>
        <span className="immersive-title">{venueName}</span>
        <ButtonGroup
          value={cameraMode === "design" ? "design" : "explore"}
          onValueChange={(value) => {
            if (value === "explore") enterExplore();
            else enterDesign(false);
          }}
          aria-label="Workspace mode"
        >
          <ButtonGroupItem value="explore">Explore</ButtonGroupItem>
          <ButtonGroupItem
            ref={designTrigger}
            value="design"
            disabled={!capture?.dinner || fallback}
            aria-controls="scene-design-panel"
            aria-expanded={toolsOpen}
            onClick={(event) => {
              event.preventDefault();
              if (toolsOpen) setToolsOpen(false);
              else {
                setCameraPanel(null);
                enterDesign();
              }
            }}
          >
            Design
          </ButtonGroupItem>
        </ButtonGroup>
      </MovableSceneNavbar>
      {capture?.dinner && !fallback && (
        <DesignTools
          snapshot={designSnapshot}
          ready={status.kind === "ready"}
          supported={Boolean(capture?.dinner && !fallback)}
          busy={storageBusy}
          notice={notice}
          transformMode={transformMode}
          aids={aids}
          onCommand={handleDesignCommand}
          onImportError={(message) => setNotice({ kind: "error", message })}
          open={toolsOpen}
          onToggle={() => {
            if (toolsOpen) setToolsOpen(false);
            else {
              setCameraPanel(null);
              enterDesign();
            }
          }}
        />
      )}
      <section
        className="viewer-navigation"
        aria-label={`3D workspace for ${venueName}`}
        onKeyDown={(event) => {
          if (event.key === "Escape" && cameraPanel) {
            event.stopPropagation();
            const id =
              cameraPanel === "controls"
                ? "camera-settings-panel"
                : "camera-help-panel";
            setCameraPanel(null);
            event.currentTarget
              .querySelector<HTMLButtonElement>(`button[aria-controls="${id}"]`)
              ?.focus();
          }
        }}
      >
        <div
          id="camera-settings-panel"
          className="viewer-controls-panel camera-expanded-panel"
          hidden={cameraPanel !== "controls"}
          role="region"
          aria-labelledby="camera-settings-title"
        >
          <h2 id="camera-settings-title" className="camera-panel-title">
            Camera settings
          </h2>
          <div className="viewer-toolbar">
            <span className="badge">
              {capture && !fallback
                ? "Real venue capture · optimized SPZ"
                : "Illustrative placeholder · not the selected capture"}
            </span>
            <button
              type="button"
              className="button"
              disabled={status.kind === "loading" || status.kind === "error"}
              onClick={() => scene.current?.resetView()}
            >
              Reset view
            </button>
          </div>
          <div
            className="viewer-camera-controls"
            role="group"
            aria-label="Camera mode"
          >
            {(["orbit", "look", "fly", "walk"] as const)
              .filter((mode) => mode !== "walk" || (capture?.walk && !fallback))
              .map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={cameraMode === mode}
                  disabled={
                    status.kind !== "ready" && status.kind !== "placeholder"
                  }
                  onClick={() => {
                    exploreMode.current = mode;
                    setToolsOpen(false);
                    modeRef.current = mode;
                    setCameraMode(mode);
                    scene.current?.setCameraMode(mode);
                  }}
                >
                  {mode === "orbit"
                    ? "Orbit mode"
                    : mode === "look"
                      ? "Look around"
                      : mode === "fly"
                        ? "Fly / Explore"
                        : "Walk (bounded)"}
                </button>
              ))}
          </div>
          <div
            className="viewer-camera-controls"
            role="group"
            aria-label="Camera navigation"
          >
            {(cameraMode !== "orbit" && cameraMode !== "design"
              ? ["Look left", "Look right", "Look up", "Look down"]
              : ["Orbit left", "Orbit right", "Zoom in", "Zoom out"]
            ).map((label, index) => (
              <button
                key={label}
                type="button"
                disabled={
                  status.kind !== "ready" && status.kind !== "placeholder"
                }
                onClick={() => {
                  const instance = scene.current;
                  if (!instance) return;
                  const angle = Math.PI / 12;
                  if (cameraMode !== "orbit" && cameraMode !== "design") {
                    const deltas: [number, number][] = [
                      [angle, 0],
                      [-angle, 0],
                      [0, angle],
                      [0, -angle],
                    ];
                    const delta = deltas[index];
                    if (delta) instance.look(...delta);
                  } else if (index < 2)
                    instance.orbit(index === 0 ? -angle : angle);
                  else instance.zoom(index === 2 ? 0.85 : 1 / 0.85);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {(cameraMode === "fly" || cameraMode === "walk") && (
            <>
              <p className="fine">
                {cameraMode === "walk"
                  ? "Bounded walk · approximate flat floor and conservative keep-out areas. No stairs, jumping, or imported voxel collision. Real-world scale is unverified."
                  : "Fly mode · no collision detection. You can pass through walls or leave the capture. Reset view returns you to the venue."}
              </p>
              <div
                className="viewer-camera-controls"
                role="group"
                aria-label="Move through venue"
              >
                {[
                  "Forward",
                  "Back",
                  "Strafe left",
                  "Strafe right",
                  "Up",
                  "Down",
                ]
                  .filter((_, index) => cameraMode === "fly" || index < 4)
                  .map((label, index) => (
                    <button
                      key={label}
                      type="button"
                      disabled={
                        status.kind !== "ready" && status.kind !== "placeholder"
                      }
                      onClick={() => {
                        const directions: [number, number, number][] = [
                          [0, 0, 1],
                          [0, 0, -1],
                          [-1, 0, 0],
                          [1, 0, 0],
                          [0, 1, 0],
                          [0, -1, 0],
                        ];
                        const direction = directions[index];
                        if (direction) scene.current?.move(...direction);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                <label>
                  Movement speed{" "}
                  <select
                    value={moveSpeed}
                    onChange={(event) => {
                      const speed = Number(event.target.value);
                      speedRef.current = speed;
                      setMoveSpeed(speed);
                      scene.current?.setMoveSpeed(speed);
                    }}
                  >
                    <option value={1}>Slow</option>
                    <option value={3}>Normal</option>
                    <option value={6}>Fast</option>
                  </select>
                </label>
              </div>
              <button
                type="button"
                className="button"
                disabled={
                  status.kind !== "ready" && status.kind !== "placeholder"
                }
                onClick={() => host.current?.querySelector("canvas")?.focus()}
              >
                Focus viewer for keyboard movement
              </button>
            </>
          )}
        </div>
        <div className="viewer-feedback" hidden={status.kind === "ready"}>
          <p
            role={status.kind === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {status.message}
          </p>
          {status.kind === "error" && (
            <button
              type="button"
              className="button"
              onClick={() => {
                setFallback(false);
                setAttempt((value) => value + 1);
              }}
            >
              Retry viewer
            </button>
          )}
          {capture && !fallback && status.kind === "error" && (
            <button
              className="button"
              type="button"
              onClick={() => {
                modeRef.current = "orbit";
                setCameraMode("orbit");
                setFallback(true);
              }}
            >
              Use illustrative placeholder
            </button>
          )}
        </div>
        <div
          id="camera-help-panel"
          className="viewer-controls-panel camera-expanded-panel"
          hidden={cameraPanel !== "help"}
          role="region"
          aria-labelledby="camera-help-title"
        >
          <h2 id="camera-help-title" className="camera-panel-title">
            Help & scene credits
          </h2>
          {capture && (
            <p className="fine">
              Capture: {capture.creator} · {capture.license}.{" "}
              {capture.localId ? (
                "Imported from this browser."
              ) : (
                <>
                  Optimized for this viewer.{" "}
                  <a href={assetPath(capture.permissionRecord)}>Downloaded license</a>.
                </>
              )}{" "}
              {fallback
                ? "Showing fallback geometry."
                : capture.walk
                  ? "Walking uses an approximate floor and bounds; dimensions are not measured."
                  : "Floor and real-world scale are not yet calibrated."}
            </p>
          )}
          <p className="fine">
            {cameraMode === "walk"
              ? "Walk: focus the viewer and use W/A/S/D, or use the movement buttons. Drag or arrow keys to look. Looking up/down does not change eye height; movement stays on the configured flat floor."
              : cameraMode === "fly"
                ? "Fly: focus the viewer, then use W/A/S/D to move, Q/E to go down/up, and drag or arrow keys to look. Movement follows your viewing direction. The movement buttons also work with touch."
                : cameraMode !== "orbit" && cameraMode !== "design"
                  ? "Look around: drag to turn and tilt from the current camera position, or focus the viewer and use arrow keys. Use Look up to see the upper façades. This mode does not move your position or implement walking."
                  : "Orbit: drag to orbit, scroll or pinch to zoom, right-drag or two-finger drag to pan. Switch to Look around to look upward from the current position."}{" "}
            Reset view restores the current mode’s starting view. Use Design
            tools to add and edit objects. Terrain-aware walking and measured
            scale remain planned.
          </p>
        </div>
        <CameraToolbar
          ready={status.kind === "ready" || status.kind === "placeholder"}
          panel={cameraPanel}
          onPanelChange={setCameraPanel}
          onReset={() => scene.current?.resetView()}
          onFocus={() => host.current?.querySelector("canvas")?.focus()}
        />
      </section>
    </div>
  );
}
