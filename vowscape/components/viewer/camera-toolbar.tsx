"use client";

import { CameraDock, DockButton } from "./camera-dock";
import { useState, useSyncExternalStore } from "react";
import {
  CircleHelp,
  Crosshair,
  Maximize,
  Minimize,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

export type CameraPanel = "controls" | "help" | null;
const subscribeFullscreen = (notify: () => void) => {
  document.addEventListener("fullscreenchange", notify);
  return () => document.removeEventListener("fullscreenchange", notify);
};
const serverSnapshot = () => false;

export function CameraToolbar({
  ready,
  panel,
  onPanelChange,
  onReset,
  onFocus,
}: {
  ready: boolean;
  panel: CameraPanel;
  onPanelChange: (panel: CameraPanel) => void;
  onReset: () => void;
  onFocus: () => void;
}) {
  const fullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => Boolean(document.fullscreenElement),
    serverSnapshot
  );
  const fullscreenSupported = useSyncExternalStore(
    subscribeFullscreen,
    () => Boolean(document.fullscreenEnabled),
    serverSnapshot
  );
  const [fullscreenError, setFullscreenError] = useState<string | null>(null);
  async function toggleFullscreen() {
    setFullscreenError(null);
    try {
      // Keep the scene, design panel, and navigation together in fullscreen.
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setFullscreenError(
        "Fullscreen couldn't open. Please try again or use your browser's fullscreen option."
      );
    }
  }
  const fullscreenLabel = !fullscreenSupported
    ? "Fullscreen unavailable in this browser"
    : fullscreen
      ? "Exit fullscreen"
      : "Enter fullscreen";
  return (
    <>
      {fullscreenError && (
        <div className="viewer-feedback fullscreen-feedback" role="alert">
          <p>{fullscreenError}</p>
          <button type="button" onClick={() => setFullscreenError(null)}>
            Dismiss
          </button>
        </div>
      )}
      <CameraDock>
        <DockButton
          type="button"
          className="camera-icon-button"
          aria-label="Camera settings"
          data-tooltip="Camera settings"
          aria-expanded={panel === "controls"}
          aria-controls="camera-settings-panel"
          onClick={() =>
            onPanelChange(panel === "controls" ? null : "controls")
          }
        >
          <SlidersHorizontal size={19} aria-hidden="true" />
        </DockButton>
        <DockButton
          type="button"
          className="camera-icon-button"
          aria-label="Reset view"
          data-tooltip="Reset view"
          disabled={!ready}
          onClick={onReset}
        >
          <RotateCcw size={19} aria-hidden="true" />
        </DockButton>
        <DockButton
          type="button"
          className="camera-icon-button"
          aria-label="Focus scene for keyboard navigation"
          data-tooltip="Focus scene · keyboard controls"
          disabled={!ready}
          onClick={onFocus}
        >
          <Crosshair size={19} aria-hidden="true" />
        </DockButton>
        <span className="camera-toolbar-divider" aria-hidden="true" />
        <DockButton
          type="button"
          className="camera-icon-button"
          aria-label="Help and scene credits"
          data-tooltip="Help & credits"
          aria-expanded={panel === "help"}
          aria-controls="camera-help-panel"
          onClick={() => onPanelChange(panel === "help" ? null : "help")}
        >
          <CircleHelp size={19} aria-hidden="true" />
        </DockButton>
        <DockButton
          type="button"
          className="camera-icon-button"
          aria-label={fullscreenLabel}
          aria-pressed={fullscreen}
          data-tooltip={fullscreenLabel}
          disabled={!fullscreenSupported}
          onClick={() => void toggleFullscreen()}
        >
          {fullscreen ? (
            <Minimize size={19} aria-hidden="true" />
          ) : (
            <Maximize size={19} aria-hidden="true" />
          )}
        </DockButton>
      </CameraDock>
    </>
  );
}
