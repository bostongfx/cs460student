import { VenueCards } from "@/components/venue-cards";
export default function Venues() {
  return (
    <main id="main-content" className="shell route-page">
      <p className="eyebrow">The venue collection</p>
      <h1>Find a sense of place.</h1>
      <p className="intro">
        Explore real 3D captures and create your own arrangement with the same
        editing tools in every venue. These are demonstration environments, not
        bookable wedding venues. Source links open the original capture pages.
      </p>
      <VenueCards />
    </main>
  );
}
