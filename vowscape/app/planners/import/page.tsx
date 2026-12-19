import { SproutsBackground } from "@/components/ui/sprouts-background";
import { PlannerImportForm } from "@/components/planner-import-form";
import { assetPath } from "@/lib/asset-path";

export default function PlannerImport() {
  return (
    <main
      id="main-content"
      className="shell route-page planner-import-page"
      tabIndex={0}
    >
      <SproutsBackground spacing={28} opacity={0.1} color="var(--foreground)" />
      <p className="eyebrow">For wedding planners</p>
      <h1>Bring your space into view.</h1>
      <p className="intro">
        Add a prepared 3D capture to explore and design in your own venue. It
        stays in this browser on this device.
      </p>
      <div className="planner-sample">
        <p>
          Trying it out? Download the sample files, then choose them in the form
          below. Use floor 0 and rotation 0°.
        </p>
        <p>
          For the Capitoline capture, use floor 0.85 and rotation 180°. Other
          captures may require different values.
        </p>
        <a href={assetPath("/sample/planner-sample.spz")} download>
          Download sample capture
        </a>
        {" · "}
        <a href={assetPath("/sample/planner-sample.svg")} download>
          Download sample preview
        </a>
      </div>
      <PlannerImportForm />
      <p className="planner-import-note">
        Imported venues and layouts are saved locally, not shared or backed up
        online. Clearing browser storage removes them.
      </p>
    </main>
  );
}
