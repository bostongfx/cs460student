"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Building2,
  MapPin,
  FileText,
  Image as ImageIcon,
  Upload,
  UserRound,
  BadgeCheck,
  Link2,
  Ruler,
  RotateCw,
  Camera,
  Check,
  Loader2,
  Save,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { saveImportedVenue } from "@/lib/viewer/imported-venues";

function FormField({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <label className="planner-field">
      <span className="planner-field-label">{label}</span>
      <span className="planner-input-group">
        <Icon size={17} aria-hidden="true" />
        {children}
      </span>
    </label>
  );
}

export function PlannerImportForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "checking" | "saving" | "saved"
  >("idle");
  const processing = useRef(false);
  const controller = useRef<AbortController | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();
  useEffect(
    () => () => {
      controller.current?.abort();
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (processing.current) return;
    setError("");
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const file = data.get("capture");
    const preview = data.get("preview");
    const floor = Number(value("floor"));
    const rotation = Number(value("rotation"));
    const cameraPosition = ["cameraX", "cameraY", "cameraZ"].map((key) =>
      Number(value(key))
    ) as [number, number, number];
    const cameraTarget = ["targetX", "targetY", "targetZ"].map((key) =>
      Number(value(key))
    ) as [number, number, number];
    if (
      !(file instanceof File) ||
      !file.name.toLowerCase().endsWith(".spz") ||
      file.size < 20
    ) {
      setError("Choose a valid .spz capture file.");
      return;
    }
    if (
      !(preview instanceof File) ||
      !preview.type.startsWith("image/") ||
      !preview.size
    ) {
      setError("Choose a preview image.");
      return;
    }
    if (
      ![
        value("name"),
        value("location"),
        value("creator"),
        value("license"),
      ].every(Boolean)
    ) {
      setError("Complete the venue name, location, creator, and license.");
      return;
    }
    if (
      ![floor, rotation, ...cameraPosition, ...cameraTarget].every(
        Number.isFinite
      ) ||
      cameraPosition.every(
        (coordinate, index) => coordinate === cameraTarget[index]
      )
    ) {
      setError("Enter valid scene settings.");
      return;
    }
    processing.current = true;
    setBusy(true);
    setStatus("checking");
    const reset = () => {
      processing.current = false;
      setBusy(false);
      setStatus("idle");
    };
    try {
      const signature = new Uint8Array(await file.slice(0, 2).arrayBuffer());
      if (signature[0] !== 0x1f || signature[1] !== 0x8b) throw new Error();
      const reader = file
        .stream()
        .pipeThrough(new DecompressionStream("gzip"))
        .getReader();
      let header = new Uint8Array(0);
      try {
        while (header.length < 16) {
          const { value: chunk, done } = await reader.read();
          if (done) break;
          const joined = new Uint8Array(header.length + chunk.length);
          joined.set(header);
          joined.set(chunk, header.length);
          header = joined;
        }
      } finally {
        await reader.cancel().catch(() => {});
      }
      if (
        header.length < 16 ||
        String.fromCharCode(...header.slice(0, 4)) !== "NGSP" ||
        new DataView(header.buffer).getUint32(8, true) === 0
      )
        throw new Error();
    } catch {
      setError(
        "This SPZ file could not be read. Choose a valid capture and try again."
      );
      reset();
      return;
    }
    const source = value("source");
    if (source) {
      try {
        if (!["http:", "https:"].includes(new URL(source).protocol))
          throw new Error();
      } catch {
        setError("Enter a valid http or https source URL.");
        reset();
        return;
      }
    }
    try {
      const id = `local-${crypto.randomUUID()}`;
      const creator = value("creator"),
        license = value("license");
      const venue = {
        id,
        name: value("name"),
        location: value("location"),
        description: value("description"),
        creator,
        license,
        source,
        attribution: value("attribution"),
        preview,
        capture: {
          localId: id,
          assetPath: file.name,
          creator,
          license,
          permissionRecord: "browser-local",
          rotation: [(rotation * Math.PI) / 180, 0, 0],
          cameraPosition,
          cameraTarget,
          designFloor: floor,
          initialLayout: "empty",
          dinner: {
            center: [0, 0],
            floorHeight: floor,
            length: 6,
            width: 1.25,
            seatsPerSide: 6,
          },
        },
      } satisfies import("@/lib/viewer/imported-venues").ImportedVenue;
      const abort = new AbortController();
      controller.current = abort;
      const { verifyImportedCapture } =
        await import("@/lib/viewer/verify-import");
      await verifyImportedCapture(file, venue.capture, abort.signal);
      setStatus("saving");
      await saveImportedVenue(venue, file);
      if (abort.signal.aborted) return;
      setStatus("saved");
      timer.current = setTimeout(
        () => router.push(`/editor?venue=${encodeURIComponent(id)}`),
        900
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not save the venue. Check browser storage and try again."
      );
      reset();
    }
  }
  return (
    <form
      className="planned-form"
      onSubmit={submit}
      aria-label="Import a venue"
      tabIndex={0}
    >
      <fieldset disabled={busy}>
        <legend>Venue details</legend>
        <FormField label="Venue name" icon={Building2}>
          <input
            name="name"
            required
            maxLength={100}
            placeholder="Name your venue"
          />
        </FormField>
        <FormField label="Location" icon={MapPin}>
          <input
            name="location"
            required
            maxLength={100}
            placeholder="City, country"
          />
        </FormField>
        <FormField label="Description" icon={FileText}>
          <textarea
            name="description"
            rows={3}
            maxLength={500}
            placeholder="Describe the space"
          />
        </FormField>
        <FormField label="Preview image" icon={ImageIcon}>
          <input
            name="preview"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            required
          />
        </FormField>
        <FormField label="Prepared SPZ capture" icon={Upload}>
          <input name="capture" type="file" required />
        </FormField>
        <p className="fine">
          Choose a prepared .spz file. Photo and video reconstruction happens
          outside VowScape.
        </p>
        <FormField label="Creator" icon={UserRound}>
          <input
            name="creator"
            required
            maxLength={120}
            placeholder="Capture creator"
          />
        </FormField>
        <FormField label="License or permission" icon={BadgeCheck}>
          <input
            name="license"
            required
            maxLength={120}
            placeholder="License or permission"
          />
        </FormField>
        <FormField label="Source URL (optional)" icon={Link2}>
          <input name="source" type="url" placeholder="https://…" />
        </FormField>
        <FormField label="Attribution (optional)" icon={FileText}>
          <textarea
            name="attribution"
            rows={2}
            maxLength={500}
            placeholder="Additional credits"
          />
        </FormField>
        <label className="planner-permission">
          <input type="checkbox" name="permission" required /> I have permission
          to use this capture.
        </label>
        <h2 className="planner-section-title">Initial scene settings</h2>
        <FormField label="Floor height" icon={Ruler}>
          <input
            type="number"
            name="floor"
            step="any"
            defaultValue="0"
            required
          />
        </FormField>
        <FormField label="Capture rotation around X (degrees)" icon={RotateCw}>
          <input
            type="number"
            name="rotation"
            step="any"
            defaultValue="0"
            required
          />
        </FormField>
        <details className="planner-camera-settings">
          <summary>Adjust starting camera (optional)</summary>
          <p className="fine">Coordinates are in the capture’s scene units.</p>
          <div className="planner-coordinate-grid">
            {(
              [
                ["cameraX", "Camera X", 5],
                ["cameraY", "Camera Y", 2],
                ["cameraZ", "Camera Z", 8],
                ["targetX", "Target X", 0],
                ["targetY", "Target Y", 1],
                ["targetZ", "Target Z", 0],
              ] as const
            ).map(([name, label, initial]) => (
              <FormField key={name} label={label} icon={Camera}>
                <input
                  type="number"
                  name={name}
                  step="any"
                  defaultValue={initial}
                  required
                />
              </FormField>
            ))}
          </div>
        </details>
        {error && <p role="alert">{error}</p>}
        <motion.button
          type="submit"
          className="button planner-save-button"
          data-status={status}
          whileHover={!busy && !reducedMotion ? { scale: 1.02 } : {}}
          whileTap={!busy && !reducedMotion ? { scale: 0.98 } : {}}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              className="planner-save-content"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {status === "saved" ? (
                <Check size={16} aria-hidden="true" />
              ) : status === "idle" ? (
                <Save size={16} aria-hidden="true" />
              ) : (
                <Loader2
                  size={16}
                  className="planner-save-spinner"
                  aria-hidden="true"
                />
              )}
              {status === "idle"
                ? "Save"
                : status === "checking"
                  ? "Checking scene…"
                  : status === "saving"
                    ? "Saving…"
                    : "Saved"}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <span className="sr-only" role="status">
          {status === "checking"
            ? "Checking that the scene renders."
            : status === "saving"
              ? "Saving your venue in this browser."
              : status === "saved"
                ? "Venue saved. Opening scene."
                : ""}
        </span>
      </fieldset>
    </form>
  );
}
