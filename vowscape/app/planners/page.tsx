import Link from "next/link";
export default function Planners() {
  return (
    <main id="main-content" className="shell route-page">
      <p className="eyebrow">For wedding planners</p>
      <h1>
        Bring the space
        <br />
        to the couple.
      </h1>
      <p className="intro">
        Vowscape is being built to help planners and couples imagine a
        destination wedding together, even when an in-person visit is out of
        reach.
      </p>
      <section className="workspace">
        <div>
          <h2>A place for your captures.</h2>
          <Link className="button" href="/planners/import">
            View planned import form →
          </Link>
          <p>
            The planned local import flow will accept venue details, a preview,
            and a processed splat file, followed by floor, scale, camera, and
            walking setup.
          </p>
          <p>
            Venue import is not available yet. Raw photos and videos will
            require reconstruction outside this application.
          </p>
        </div>
        <aside>
          <h3>Prototype scope</h3>
          <p>
            Browser-local venues and layouts, with source credits and JSON
            transfer.
          </p>
          <h3>Later platform work</h3>
          <p>
            Accounts, shared projects, cloud publishing, and collaboration.
            Booking and payments are outside the December 10 prototype.
          </p>
        </aside>
      </section>
    </main>
  );
}
