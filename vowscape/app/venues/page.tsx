import { ImportedVenueCards } from "@/components/imported-venue-cards";
import { VenueCards } from "@/components/venue-cards";
export default function Venues() {
  return (
    <div className="venues-page">
      <main id="main-content" className="shell route-page">
        <p className="eyebrow">The venue collection</p>
        <h1>Find a sense of place.</h1>
        <p className="intro">
          Explore beautiful spaces in 3D and imagine your celebration in a place
          that feels like you.
        </p>
        <ImportedVenueCards />
        <VenueCards />
      </main>
    </div>
  );
}
