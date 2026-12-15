"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getVenue } from "@/lib/venues";
import { ImportedViewerLoader } from "@/components/viewer/imported-viewer-loader";
import { ViewerLoader } from "@/components/viewer/viewer-loader";

export function EditorContent() {
  const selected = useSearchParams().get("venue");
  if (typeof selected === "string" && selected.startsWith("local-"))
    return <ImportedViewerLoader key={selected} id={selected} />;
  const venue = getVenue(
    typeof selected === "string" ? selected : "capitoline-courtyard"
  );
  if (!venue)
    return (
      <main id="main-content" className="shell route-page">
        <h1>Environment not found.</h1>
        <p>This venue identifier is not in our demonstration catalog.</p>
        <Link href="/venues">Choose a demonstration environment →</Link>
      </main>
    );
  return (
    <main id="main-content" className="shell route-page editor-page">
      <h1 className="sr-only">{venue.name}</h1>
      <ViewerLoader
        key={venue.id}
        venueId={venue.id}
        venueName={venue.name}
        capture={venue.capture ?? null}
      />
    </main>
  );
}
