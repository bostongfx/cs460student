export default function PlannerImport() {
  return (
    <main id="main-content" className="shell route-page">
      <p className="eyebrow">Planner import / Planned workflow</p>
      <h1>Bring your space into view.</h1>
      <p className="intro">
        Import is not implemented yet. This disabled form previews the
        information the local import workflow will require. No files are
        uploaded, stored, or published.
      </p>
      <ol className="import-steps">
        <li>
          Reconstruct photos or video outside Vowscape into a processed Gaussian
          splat.
        </li>
        <li>
          Confirm reuse permission and provide source, creator, and license.
        </li>
        <li>Import the processed capture and preview image locally.</li>
        <li>
          Configure scale, orientation, floor height, camera, and walking bounds
          before saving locally.
        </li>
      </ol>
      <form className="planned-form">
        <fieldset disabled>
          <legend>Planned venue form · unavailable</legend>
          <label>
            Environment name
            <input name="name" placeholder="Name of the captured environment" />
          </label>
          <label>
            Location
            <input name="location" placeholder="City, country" />
          </label>
          <label>
            Description
            <textarea name="description" rows={3} />
          </label>
          <label>
            Preview image
            <input name="preview" type="file" accept="image/*" />
          </label>
          <label>
            Processed splat file
            <input
              name="capture"
              type="file"
              accept=".ply,.spz,.splat,.ksplat,.sog"
            />
          </label>
          <p className="fine">
            Candidate formats only; actual file validation and import remain
            planned. A SuperSplat webpage URL is not a splat file.
          </p>
          <label>
            Source URL
            <input name="source" type="url" placeholder="https://…" />
          </label>
          <label>
            Creator
            <input name="creator" />
          </label>
          <label>
            Reuse license
            <input name="license" placeholder="License and version" />
          </label>
          <label>
            Required attribution
            <textarea name="attribution" rows={2} />
          </label>
          <label>
            <input type="checkbox" name="permission" /> I have permission to
            reuse this asset.
          </label>
          <button type="button" className="button">
            Preview setup · Planned
          </button>
        </fieldset>
      </form>
      <p>
        Future storage is browser-local IndexedDB, not cloud publishing or
        backup. Accounts and shared projects remain later work.
      </p>
    </main>
  );
}
