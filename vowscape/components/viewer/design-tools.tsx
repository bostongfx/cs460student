"use client";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  Copy,
  Download,
  Grid2X2,
  HelpCircle,
  Layers,
  Magnet,
  Move3D,
  Plus,
  RotateCcw,
  RotateCw,
  Save,
  SlidersHorizontal,
  Trash2,
  Upload,
} from "lucide-react";
import type { DesignAids } from "@/lib/viewer/design-aids";
import type { GuestSettings } from "@/lib/viewer/skinned-guest";
import {
  DESIGN_LABELS,
  MIN_OBJECT_SCALE,
  MAX_OBJECT_SCALE,
  type DesignItem,
  type DesignKind,
  type DesignSnapshot,
} from "@/lib/viewer/design-schema";
import { ObjectPreview } from "./object-preview";
import GlideSelect from "@/components/GlideSelect";
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group";

export type DesignCommand =
  | { type: "aids"; settings: DesignAids }
  | { type: "add"; kind: DesignKind; guest?: GuestSettings }
  | { type: "select"; id: string }
  | { type: "view" }
  | { type: "restore" }
  | { type: "handles"; mode: "translate" | "rotate" }
  | { type: "nudge"; dx: number; dy?: number; dz: number; yaw: number }
  | { type: "transform"; x: number; y: number; z: number; yaw: number }
  | { type: "resize-preview"; scale: number }
  | { type: "resize"; scale: number }
  | { type: "duplicate" }
  | { type: "delete" }
  | { type: "dance" }
  | { type: "guest-settings"; settings: GuestSettings }
  | { type: "save" }
  | { type: "load" }
  | { type: "export" }
  | { type: "import"; document: unknown };
export type DesignNotice = { kind: "error" | "info"; message: string } | null;

const CATALOGUE: {
  kind: DesignKind;
  name: string;
  category: string;
  detail: string;
  female?: boolean;
}[] = [
  {
    kind: "dinner",
    name: "Banquet table",
    category: "Furniture",
    detail: "Table + 26 chairs",
  },
  {
    kind: "white-couch",
    name: "White couch",
    category: "Furniture",
    detail: "Lounge seating",
  },
  {
    kind: "flowers",
    name: "Flower arrangement",
    category: "Florals",
    detail: "Tabletop friendly",
  },
  {
    kind: "flower-vase",
    name: "Flower vase",
    category: "Florals",
    detail: "Tabletop friendly",
  },
  {
    kind: "white-flower-vase",
    name: "White flower vase",
    category: "Florals",
    detail: "Tabletop friendly",
  },
  {
    kind: "flower-stand",
    name: "Vertical flower stand",
    category: "Florals",
    detail: "Floor arrangement",
  },
  {
    kind: "arch",
    name: "Wedding arch",
    category: "Décor",
    detail: "Ceremony backdrop",
  },
  {
    kind: "mirror",
    name: "Mirror",
    category: "Décor",
    detail: "Freestanding accent",
  },
  {
    kind: "wedding-gazebo",
    name: "Wedding gazebo",
    category: "Décor",
    detail: "Ceremony pavilion",
  },
  {
    kind: "guest",
    name: "Male guest",
    category: "Guests",
    detail: "Animated character",
  },
  {
    kind: "guest",
    name: "Female guest",
    category: "Guests",
    detail: "Animated character",
    female: true,
  },
];

const CATEGORY_OPTIONS = ["All", "Furniture", "Florals", "Décor", "Guests"].map(
  (value) => ({
    value,
    label: value,
    tag: String(
      CATALOGUE.filter((item) => value === "All" || item.category === value)
        .length
    ),
  })
);

function NumberField({
  label,
  value,
  min,
  max,
  step = 0.25,
  onCommit,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onCommit: (value: number) => void;
}) {
  const formatted = String(Number(value.toFixed(3)));
  const [editing, setEditing] = useState<string | null>(null);
  const draft = editing ?? formatted;
  return (
    <label className="design-number-field">
      <span>{label}</span>
      <input
        type="number"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={draft}
        onChange={(event) => setEditing(event.target.value)}
        onBlur={() => {
          const next = Number(draft);
          if (
            editing !== null &&
            draft.trim() &&
            Number.isFinite(next) &&
            (min === undefined || next >= min) &&
            (max === undefined || next <= max)
          )
            onCommit(next);
          setEditing(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            event.currentTarget.blur();
          }
          if (event.key === "Escape") {
            event.stopPropagation();
            setEditing(null);
          }
        }}
      />
    </label>
  );
}

function SizeControls({
  item,
  onCommand,
}: {
  item: DesignItem;
  onCommand: (command: DesignCommand) => void;
}) {
  const percent = (item.scale ?? 1) * 100;
  const [draft, setDraft] = useState<number | null>(null);
  const active = useRef(false);
  const finish = (value: number) => {
    if (!active.current) return;
    active.current = false;
    onCommand({ type: "resize", scale: value / 100 });
    setDraft(null);
  };
  const cancel = () => {
    if (!active.current) return;
    active.current = false;
    onCommand({ type: "resize-preview", scale: item.scale ?? 1 });
    setDraft(null);
  };
  return (
    <div className="design-size-controls">
      <div className="design-field-heading">
        <h4>Size</h4>
        <span>Uniform proportions</span>
      </div>
      <label className="design-size-slider">
        <span className="sr-only">Object size</span>
        <input
          type="range"
          aria-label="Object size"
          aria-describedby={`size-help-${item.id}`}
          aria-valuetext={`${Math.round(draft ?? percent)}%`}
          min={MIN_OBJECT_SCALE * 100}
          max={MAX_OBJECT_SCALE * 100}
          step={1}
          value={draft ?? percent}
          onInput={(event) => {
            const value = Number(event.currentTarget.value);
            active.current = true;
            setDraft(value);
            onCommand({ type: "resize-preview", scale: value / 100 });
          }}
          onPointerDown={(event) =>
            event.currentTarget.setPointerCapture(event.pointerId)
          }
          onPointerUp={(event) => finish(Number(event.currentTarget.value))}
          onLostPointerCapture={cancel}
          onPointerCancel={cancel}
          onKeyUp={(event) => {
            if (
              [
                "ArrowLeft",
                "ArrowRight",
                "ArrowUp",
                "ArrowDown",
                "Home",
                "End",
                "PageUp",
                "PageDown",
              ].includes(event.key)
            )
              finish(Number(event.currentTarget.value));
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              cancel();
            }
          }}
          onBlur={(event) => finish(Number(event.currentTarget.value))}
        />
      </label>
      <div className="design-size-limits" aria-hidden="true">
        <span>10%</span>
        <span>300%</span>
      </div>
      <div className="design-size-value">
        <NumberField
          label="Size (%)"
          min={MIN_OBJECT_SCALE * 100}
          max={MAX_OBJECT_SCALE * 100}
          step={1}
          value={draft ?? percent}
          onCommit={(value) =>
            onCommand({ type: "resize", scale: value / 100 })
          }
        />
        <button
          type="button"
          onClick={() => onCommand({ type: "resize", scale: 1 })}
        >
          <RotateCcw size={14} aria-hidden="true" /> Reset to 100%
        </button>
      </div>
      <p id={`size-help-${item.id}`} className="design-size-help">
        Preview 10%–300%. Release to apply. If it won’t fit, the last valid size
        is restored.
      </p>
    </div>
  );
}

export function DesignTools({
  snapshot,
  ready,
  supported,
  busy,
  notice,
  transformMode,
  aids,
  onCommand,
  onImportError,
  open,
  onToggle,
}: {
  snapshot: DesignSnapshot;
  ready: boolean;
  supported: boolean;
  busy: boolean;
  notice: DesignNotice;
  transformMode: "translate" | "rotate";
  aids: DesignAids;
  onCommand: (command: DesignCommand) => void;
  onImportError: (message: string) => void;
  open: boolean;
  onToggle: () => void;
}) {
  const [tab, setTab] = useState("objects");
  const [category, setCategory] = useState("All");
  const id = useId();
  const panel = useRef<HTMLElement>(null);
  const edgeHandle = useRef<HTMLButtonElement>(null);
  const importInput = useRef<HTMLInputElement>(null);
  const selected = snapshot.items.find(
    (item) => item.id === snapshot.selectedId
  );
  const disabled = !ready || !supported || busy;
  const visibleObjects = CATALOGUE.filter(
    (item) => category === "All" || item.category === category
  );
  useEffect(() => {
    if (open)
      panel.current
        ?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')
        ?.focus({ preventScroll: true });
  }, [open]);
  const collapse = () => {
    onToggle();
    edgeHandle.current?.focus({ preventScroll: true });
  };
  const commitPosition = (axis: "x" | "y" | "z" | "yaw", value: number) => {
    if (selected)
      onCommand({
        type: "transform",
        x: selected.x,
        y: selected.y ?? 0,
        z: selected.z,
        yaw: selected.yaw,
        [axis]: value,
      });
  };
  return (
    <div className="design-studio-shell" data-open={open}>
      <button
        ref={edgeHandle}
        type="button"
        className="scene-design-toggle"
        aria-controls="scene-design-panel"
        aria-expanded={open}
        aria-label={open ? "Collapse Design Studio" : "Open Design Studio"}
        title={open ? "Collapse Design Studio" : "Open Design Studio"}
        onClick={onToggle}
      >
        {open ? (
          <ArrowRight size={20} aria-hidden="true" />
        ) : (
          <ArrowLeft size={20} aria-hidden="true" />
        )}
      </button>
      <aside
        ref={panel}
        inert={!open}
        aria-hidden={!open}
        id="scene-design-panel"
        className="scene-design-panel"
        aria-labelledby={`${id}-title`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            collapse();
          }
        }}
      >
        <header className="design-panel-header">
          <div>
            <h2 id={`${id}-title`}>Design studio</h2>
          </div>
        </header>
        <ButtonGroup
          className="design-tabs"
          value={tab}
          onValueChange={setTab}
          role="tablist"
          aria-label="Design tools"
        >
          {[
            { key: "objects", label: "Objects", icon: Box },
            { key: "edit", label: "Edit", icon: SlidersHorizontal },
            { key: "layout", label: "Layout", icon: Layers },
          ].map(({ key, label, icon: Icon }, index) => (
            <ButtonGroupItem
              key={key}
              value={key}
              aria-pressed={undefined}
              type="button"
              role="tab"
              id={`${id}-${key}-tab`}
              aria-controls={`${id}-${key}`}
              aria-selected={tab === key}
              tabIndex={tab === key ? 0 : -1}
              onKeyDown={(event) => {
                const keys = ["objects", "edit", "layout"];
                const next =
                  event.key === "ArrowRight"
                    ? (index + 1) % 3
                    : event.key === "ArrowLeft"
                      ? (index + 2) % 3
                      : event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? 2
                          : -1;
                if (next >= 0) {
                  event.preventDefault();
                  setTab(keys[next]!);
                  event.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                    [next]?.focus();
                }
              }}
            >
              <Icon size={15} aria-hidden="true" />
              {label}
            </ButtonGroupItem>
          ))}
        </ButtonGroup>
        {notice && (
          <p
            className={`design-panel-notice ${notice.kind}`}
            role={notice.kind === "error" ? "alert" : "status"}
          >
            {notice.message}
          </p>
        )}
        {!supported && (
          <p className="design-panel-notice">
            Design tools are available in the Capitoline courtyard.
          </p>
        )}
        <div className="design-panel-scroll">
          <section
            role="tabpanel"
            id={`${id}-objects`}
            aria-labelledby={`${id}-objects-tab`}
            hidden={tab !== "objects"}
            tabIndex={0}
          >
            <div className="design-category-select">
              {open && tab === "objects" && (
                <GlideSelect
                  options={CATEGORY_OPTIONS}
                  value={category}
                  defaultValue="All"
                  onChange={(value: string) => setCategory(value)}
                  ariaLabel="Object category"
                  showTags
                  accentColor="var(--pink-ink)"
                  surfaceColor="var(--surface)"
                  highlightColor="var(--green)"
                  textColor="var(--foreground)"
                  size="md"
                  radius={10}
                  menuWidth={210}
                  placement="bottom"
                  align="left"
                  popDuration={180}
                  glideDuration={220}
                  rememberPosition
                />
              )}
              <span className="design-count" role="status">
                {visibleObjects.length}{" "}
                {visibleObjects.length === 1 ? "object" : "objects"}
              </span>
            </div>
            <p className="design-catalogue-capacity design-count" role="status">
              {snapshot.items.length}{" "}
              {snapshot.items.length === 1 ? "object" : "objects"} · Limit 40
            </p>
            <fieldset disabled={disabled} className="design-catalogue">
              <legend className="sr-only">Add an object</legend>
              {visibleObjects.map((item) => (
                <article className="design-object-card" key={item.name}>
                  <div
                    className={`design-object-thumbnail ${item.category === "Florals" ? "floral" : ""}`}
                  >
                    <ObjectPreview
                      kind={item.kind}
                      female={Boolean(item.female)}
                    />
                  </div>
                  <div className="design-object-card-copy">
                    <h4>{item.name}</h4>
                    <p>{item.detail}</p>
                    <button
                      type="button"
                      aria-label={`Add ${item.name.toLowerCase()}`}
                      onClick={() =>
                        onCommand({
                          type: "add",
                          kind: item.kind,
                          ...(item.female
                            ? { guest: { character: "female" as const } }
                            : {}),
                        })
                      }
                    >
                      <Plus size={13} aria-hidden="true" /> Add
                    </button>
                  </div>
                </article>
              ))}
            </fieldset>
          </section>
          <section
            role="tabpanel"
            id={`${id}-edit`}
            aria-labelledby={`${id}-edit-tab`}
            hidden={tab !== "edit"}
            tabIndex={0}
          >
            {selected ? (
              <>
                <div className="design-selected-object">
                  <div className="design-selected-preview">
                    <ObjectPreview
                      kind={selected.kind}
                      female={selected.guest?.character === "female"}
                    />
                  </div>
                  <div>
                    <p className="design-kicker">Selected object</p>
                    <h3>{DESIGN_LABELS[selected.kind]}</h3>
                    <span
                      className={`design-attachment-badge ${selected.support ? "attached" : ""}`}
                    >
                      {selected.support ? (
                        <>
                          <Check size={12} aria-hidden="true" /> On tabletop
                        </>
                      ) : (selected.y ?? 0) > 0 ? (
                        "Free placement"
                      ) : (
                        "On the floor"
                      )}
                    </span>
                  </div>
                </div>
                <fieldset disabled={disabled} className="design-edit-fields">
                  <legend className="sr-only">Edit selected object</legend>
                  <button
                    type="button"
                    className="design-wide-button"
                    onClick={() => onCommand({ type: "view" })}
                  >
                    <Move3D size={15} aria-hidden="true" />
                    Frame selected object
                  </button>
                  <div
                    className="design-transform-toggle"
                    role="group"
                    aria-label="Transform mode"
                  >
                    <button
                      type="button"
                      aria-pressed={transformMode === "translate"}
                      onClick={() =>
                        onCommand({ type: "handles", mode: "translate" })
                      }
                    >
                      <Move3D size={16} aria-hidden="true" />
                      Move
                    </button>
                    <button
                      type="button"
                      aria-pressed={transformMode === "rotate"}
                      onClick={() =>
                        onCommand({ type: "handles", mode: "rotate" })
                      }
                    >
                      <RotateCw size={16} aria-hidden="true" />
                      Rotate
                    </button>
                  </div>
                  <div className="design-field-heading">
                    <h4>Position</h4>
                    <span>Scene units</span>
                  </div>
                  <div className="design-position-fields" key={selected.id}>
                    <NumberField
                      label="X"
                      value={selected.x}
                      onCommit={(value) => commitPosition("x", value)}
                    />
                    <NumberField
                      label="Y"
                      value={selected.y ?? 0}
                      min={0}
                      step={0.1}
                      onCommit={(value) => commitPosition("y", value)}
                    />
                    <NumberField
                      label="Z"
                      value={selected.z}
                      onCommit={(value) => commitPosition("z", value)}
                    />
                  </div>
                  <div className="design-rotation-field">
                    <NumberField
                      label="Rotation (°)"
                      step={15}
                      value={(selected.yaw * 180) / Math.PI}
                      onCommit={(value) =>
                        commitPosition("yaw", (value * Math.PI) / 180)
                      }
                    />
                  </div>
                  <SizeControls
                    key={`size-${selected.id}`}
                    item={selected}
                    onCommand={onCommand}
                  />
                  <div className="design-field-heading">
                    <h4>Placement aids</h4>
                  </div>
                  <div
                    className="design-aid-toggles"
                    role="group"
                    aria-label="Placement aids"
                  >
                    {(
                      [
                        {
                          key: "grid",
                          label: "Grid",
                          icon: Grid2X2,
                          help: "Show the ground grid",
                        },
                        {
                          key: "positionSnap",
                          label: "Snap",
                          icon: Magnet,
                          help: "Snap horizontal movement to 0.25 units",
                        },
                        {
                          key: "rotationSnap",
                          label: "15°",
                          icon: RotateCw,
                          help: "Snap rotation to 15 degrees",
                        },
                        {
                          key: "guides",
                          label: "Guides",
                          icon: Move3D,
                          help: "Show object alignment guides",
                        },
                      ] as const
                    ).map(({ key, label, icon: Icon, help }) => (
                      <button
                        key={key}
                        type="button"
                        title={help}
                        aria-label={help}
                        aria-pressed={aids[key]}
                        onClick={() =>
                          onCommand({
                            type: "aids",
                            settings: { ...aids, [key]: !aids[key] },
                          })
                        }
                      >
                        <Icon size={14} aria-hidden="true" />
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="design-object-actions">
                    <button
                      type="button"
                      onClick={() => onCommand({ type: "duplicate" })}
                    >
                      <Copy size={15} aria-hidden="true" />
                      Duplicate
                    </button>
                    <button
                      type="button"
                      className="design-danger"
                      title={
                        selected.kind === "dinner"
                          ? "Delete this table and its attached decorations"
                          : "Delete selected object"
                      }
                      onClick={() => onCommand({ type: "delete" })}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                  {selected?.kind === "guest" && (
                    <fieldset>
                      <legend>Guest animation</legend>
                      <label>
                        Character
                        <select
                          value={selected.guest?.character ?? "male"}
                          onChange={(event) =>
                            onCommand({
                              type: "guest-settings",
                              settings: {
                                character: event.target.value as
                                  "male" | "female",
                              },
                            })
                          }
                        >
                          <option value="male">
                            Male · shirt and trousers
                          </option>
                          <option value="female">
                            Female · dress and long hair
                          </option>
                        </select>
                      </label>
                      <button
                        type="button"
                        aria-pressed={selected.dancing}
                        onClick={() => onCommand({ type: "dance" })}
                      >
                        {selected.guest?.motion === "idle"
                          ? selected.dancing
                            ? "Pause idle animation"
                            : "Start idle animation"
                          : selected.dancing
                            ? "Pause dancing"
                            : "Start dancing"}
                      </button>
                      <label>
                        Movement
                        <select
                          value={selected.guest?.motion ?? "dance"}
                          onChange={(event) =>
                            onCommand({
                              type: "guest-settings",
                              settings: {
                                motion: event.target.value as "idle" | "dance",
                              },
                            })
                          }
                        >
                          <option value="idle">Idle</option>
                          <option value="dance">Dance</option>
                        </select>
                      </label>
                      <label>
                        Speed · {selected.guest?.speed ?? 1}×
                        <input
                          type="range"
                          min="0.25"
                          max="2"
                          step="0.25"
                          value={selected.guest?.speed ?? 1}
                          onChange={(event) =>
                            onCommand({
                              type: "guest-settings",
                              settings: { speed: Number(event.target.value) },
                            })
                          }
                        />
                      </label>
                      <label>
                        {selected.guest?.character === "female"
                          ? "Dress color"
                          : "Shirt color"}
                        <input
                          type="color"
                          value={selected.guest?.outfit ?? "#6f875d"}
                          onChange={(event) =>
                            onCommand({
                              type: "guest-settings",
                              settings: { outfit: event.target.value },
                            })
                          }
                        />
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={selected.guest?.skeleton ?? false}
                          onChange={(event) =>
                            onCommand({
                              type: "guest-settings",
                              settings: { skeleton: event.target.checked },
                            })
                          }
                        />
                        Show skeleton
                      </label>
                      <p className="fine">
                        New characters stand still. Press Start dancing to
                        animate. Switching movement blends poses while playing.
                        Pause freezes the current pose.
                      </p>
                    </fieldset>
                  )}
                </fieldset>
              </>
            ) : (
              <div className="design-empty-state">
                <Move3D size={28} aria-hidden="true" />
                <h3>A detail to work on</h3>
                <p>
                  Select an object in the scene to edit its position and style.
                </p>
                <button type="button" onClick={() => setTab("objects")}>
                  Browse objects <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
          <section
            role="tabpanel"
            id={`${id}-layout`}
            aria-labelledby={`${id}-layout-tab`}
            hidden={tab !== "layout"}
            tabIndex={0}
          >
            <fieldset disabled={disabled} className="design-layout-fields">
              <legend className="sr-only">Layout controls</legend>
              <div className="design-field-heading">
                <h4>Keep your layout</h4>
                <span>Saved on this device</span>
              </div>
              <div className="design-save-actions">
                <button
                  type="button"
                  className="design-primary"
                  onClick={() => onCommand({ type: "save" })}
                >
                  <Save size={15} aria-hidden="true" />
                  {busy ? "Saving…" : "Save layout"}
                </button>
                <button
                  type="button"
                  onClick={() => onCommand({ type: "load" })}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Load saved
                </button>
                <button
                  type="button"
                  onClick={() => onCommand({ type: "export" })}
                >
                  <Download size={15} aria-hidden="true" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => importInput.current?.click()}
                >
                  <Upload size={15} aria-hidden="true" />
                  Import JSON
                </button>
              </div>
              <input
                ref={importInput}
                className="sr-only"
                tabIndex={-1}
                type="file"
                aria-label="Import layout JSON"
                accept=".json,application/json"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  if (file.size > 1_000_000) {
                    onImportError("Choose a layout JSON file under 1 MB.");
                    return;
                  }
                  try {
                    onCommand({
                      type: "import",
                      document: JSON.parse(await file.text()),
                    });
                  } catch {
                    onImportError("The selected file is not valid JSON.");
                  }
                }}
              />
              <button
                type="button"
                className="design-restore-button"
                onClick={() => onCommand({ type: "restore" })}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Restore original arrangement
              </button>
            </fieldset>
          </section>
          <details className="design-help">
            <summary>
              <HelpCircle size={14} aria-hidden="true" />A little guidance
            </summary>
            <p>
              In Move mode, drag an object directly to move it. Use the ring in
              Rotate mode to turn it. Position snapping applies on release.
              Enter X, Y, Z values for precision; Y is height above the floor.
              Press Enter or leave a field to apply.
            </p>
            <p>
              Vases and flower arrangements snap onto tables when their entire
              base fits. Move up to detach. Attached decorations follow the
              table; deleting a table also deletes its decorations.
            </p>
            <p>
              Layouts save in this browser. Export JSON for a backup you can
              transfer. Import and Restore replace your current arrangement.
            </p>
          </details>
        </div>
        <footer className="design-panel-footer">
          <span className="design-status-dot" />
          <span>
            {busy
              ? "Working on your layout"
              : !ready
                ? "Waiting for the scene"
                : "A space for your vision"}
          </span>
          <span>{snapshot.items.length} objects</span>
        </footer>
      </aside>
    </div>
  );
}
