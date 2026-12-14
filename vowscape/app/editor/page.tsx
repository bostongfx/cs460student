import Link from "next/link";
import { getVenue } from "@/lib/venues";
import { ViewerLoader } from "@/components/viewer/viewer-loader";
export default async function Editor({
  searchParams,
}: {
  searchParams: Promise<{ venue?: string | string[] }>;
}) {
  const { venue: selected } = await searchParams;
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
