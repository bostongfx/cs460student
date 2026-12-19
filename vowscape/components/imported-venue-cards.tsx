"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import {
  deleteImportedVenue,
  listImportedVenues,
  type ImportedVenue,
} from "@/lib/viewer/imported-venues";

function ImportedCard({
  venue,
  onDelete,
}: {
  venue: ImportedVenue;
  onDelete: (id: string) => void;
}) {
  const preview = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const url = URL.createObjectURL(venue.preview);
    if (preview.current) preview.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [venue.preview]);
  return (
    <article className="project-card venue-card imported-venue-card">
      <div className="venue-image">
        {/* The preview is a browser-local Blob, not a server image URL. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={preview} alt={`Preview of ${venue.name}`} />
      </div>
      <div className="card-copy">
        <p className="eyebrow">{venue.location}</p>
        <h3>{venue.name}</h3>
        <details className="venue-card-details">
          <summary>Details & credits</summary>
          {venue.description && <p>{venue.description}</p>}
          <p>
            {venue.creator} · {venue.license}
          </p>
          {venue.attribution && <p>{venue.attribution}</p>}
          {venue.source && (
            <div className="venue-source-links">
              <a href={venue.source} target="_blank" rel="noreferrer">
                Source
              </a>
            </div>
          )}
        </details>
        <div className="imported-venue-actions">
          <Link
            className="venue-primary-action"
            href={`/editor?venue=${encodeURIComponent(venue.id)}`}
          >
            <span className="venue-action-label">Explore in 3D</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Button
            variant="destructive"
            aria-label={`Remove ${venue.name}`}
            onClick={() => onDelete(venue.id)}
          >
            Remove
          </Button>
        </div>
      </div>
    </article>
  );
}
export function ImportedVenueCards() {
  const [venues, setVenues] = useState<ImportedVenue[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    listImportedVenues()
      .then((items) => {
        if (active) setVenues(items);
      })
      .catch(() => {
        if (active)
          setError("Could not load your imported venues from this browser.");
      });
    return () => {
      active = false;
    };
  }, []);
  async function remove(id: string) {
    if (
      !window.confirm(
        "Remove this local venue and its saved layout from this browser? This cannot be undone."
      )
    )
      return;
    try {
      await deleteImportedVenue(id);
      setVenues((current) => current.filter((venue) => venue.id !== id));
      setError("");
    } catch {
      setError("Could not remove the venue. Please try again.");
    }
  }
  if (!venues.length && !error) return null;
  return (
    <section
      className="imported-venues"
      aria-labelledby="imported-venues-title"
    >
      <h2 id="imported-venues-title">Your imported venues</h2>
      <p>Saved in this browser on this device.</p>
      {error && <p role="alert">{error}</p>}
      <div className="venue-carousel-rows">
        <Carousel presentation="shelf" aria-label="Imported venue collection">
          <CarouselContent aria-label="Imported venue cards">
            {venues.map((venue, index) => (
              <CarouselItem
                key={venue.id}
                aria-label={`${index + 1} of ${venues.length}: ${venue.name}`}
              >
                <ImportedCard venue={venue} onDelete={remove} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselNavigation>
            <CarouselPrevious />
            <CarouselNext />
          </CarouselNavigation>
        </Carousel>
      </div>
    </section>
  );
}
