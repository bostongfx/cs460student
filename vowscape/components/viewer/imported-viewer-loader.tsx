"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getImportedVenue,
  type ImportedVenue,
} from "@/lib/viewer/imported-venues";
import { ViewerLoader } from "./viewer-loader";

export function ImportedViewerLoader({ id }: { id: string }) {
  const [state, setState] = useState<{ venue?: ImportedVenue; error?: string }>(
    {}
  );
  useEffect(() => {
    let active = true;
    getImportedVenue(id)
      .then((venue) => {
        if (active)
          setState(
            venue
              ? { venue }
              : { error: "This venue is not saved in this browser." }
          );
      })
      .catch(() => {
        if (active)
          setState({
            error: "Could not read this venue from browser storage.",
          });
      });
    return () => {
      active = false;
    };
  }, [id]);
  if (state.error)
    return (
      <main className="shell route-page">
        <h1>Venue unavailable</h1>
        <p role="alert">{state.error}</p>
        <Link href="/venues">Back to venues</Link>
      </main>
    );
  if (!state.venue)
    return (
      <main className="shell route-page">
        <p role="status">Loading your venue…</p>
      </main>
    );
  return (
    <main id="main-content" className="shell route-page editor-page">
      <h1 className="sr-only">{state.venue.name}</h1>
      <ViewerLoader
        key={state.venue.id}
        venueId={state.venue.id}
        venueName={state.venue.name}
        capture={state.venue.capture}
      />
    </main>
  );
}
