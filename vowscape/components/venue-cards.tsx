import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { venues, type Venue } from "@/lib/venues";
function VenueRow({
  entries,
  row,
}: {
  entries: readonly Venue[];
  row: number;
}) {
  return (
    <Carousel presentation="shelf" aria-label={`Venue collection · row ${row}`}>
      <CarouselContent aria-label="Venue cards">
        {entries.map((venue, index) => (
          <CarouselItem
            key={venue.id}
            aria-label={`${index + 1} of ${entries.length}: ${venue.name}`}
          >
            <article className="project-card venue-card">
              {venue.image ? (
                <div className="venue-image">
                  <Image
                    src={venue.image}
                    alt={
                      venue.capture
                        ? `Rendered preview of ${venue.name} by ${venue.creator}`
                        : "Existing procedural garden and glass reception pavilion"
                    }
                    fill
                    sizes="(min-width: 600px) 420px, 90vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className={`venue-art art-${venue.id}`}>
                  <span>{venue.motif}</span>
                  <small>Placeholder · authentic preview unavailable</small>
                </div>
              )}
              <div className="card-copy">
                <p className="eyebrow">{venue.location}</p>
                <h3>{venue.name}</h3>
                <p className="venue-summary">{venue.description}</p>
                <span className="badge">
                  {venue.capture
                    ? "Real capture available"
                    : venue.source
                      ? "Capture integration planned"
                      : "Runnable legacy demo"}
                </span>
                <details className="venue-card-details">
                  <summary>Details & credits</summary>
                  <p className="credit">
                    {venue.creator} · {venue.license}
                  </p>
                  <p>
                    {venue.capture
                      ? "Optimized capture; downloaded asset and source license recorded. Walking uses an approximate flat floor and bounds; terrain collision and real-world scale remain unverified."
                      : venue.verification.metadata === "unverified"
                        ? "Source metadata unverified."
                        : venue.source
                          ? "Metadata reviewed in README; asset and walking unverified."
                          : "Procedural reference; no captured venue."}
                  </p>
                  {venue.capture && (
                    <p>
                      Loading the capture may take a moment. This is a
                      demonstration environment; no booking availability is
                      implied.
                    </p>
                  )}
                  <div className="venue-source-links">
                    {venue.capture && (
                      <a href={venue.capture.permissionRecord}>
                        Capture license ↗
                      </a>
                    )}
                    {venue.source ? (
                      <a href={venue.source} target="_blank" rel="noreferrer">
                        Source ↗
                      </a>
                    ) : (
                      <a href="/legacy/procedural-prototype/index.html">
                        Legacy demo ↗
                      </a>
                    )}
                  </div>
                </details>
                <Link
                  className="venue-primary-action"
                  href={`/editor?venue=${venue.id}`}
                >
                  Explore in 3D →
                </Link>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNavigation>
        <CarouselPrevious />
        <CarouselNext />
      </CarouselNavigation>
    </Carousel>
  );
}

export function VenueCards() {
  return (
    <div className="venue-carousel-rows">
      <VenueRow entries={venues.slice(0, 4)} row={1} />
      <VenueRow entries={venues.slice(4)} row={2} />
    </div>
  );
}
