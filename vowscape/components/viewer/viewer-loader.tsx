"use client";
import type { CaptureConfig } from "@/lib/viewer/capture-config";
import dynamic from "next/dynamic";
const VenueViewer = dynamic(() => import("./venue-viewer"), {
  ssr: false,
  loading: () => <p role="status">Loading browser-only 3D viewer…</p>,
});
export function ViewerLoader({
  venueId,
  venueName,
  capture,
}: {
  venueId: string;
  venueName: string;
  capture: CaptureConfig | null;
}) {
  return (
    <VenueViewer venueId={venueId} venueName={venueName} capture={capture} />
  );
}
