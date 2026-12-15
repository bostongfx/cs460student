# VowScape

VowScape is a CS460 final-project prototype for exploring destination wedding spaces and imagining an arrangement remotely. Users can browse captured venues, explore them in 3D, place decorations and animated guests, and save a layout on their own device. The project runs locally and is configured for GitHub Pages.

**[Open the live VowScape website](https://raneemabuhasan.github.io/cs460student/)** · **[Browse the source repository](https://github.com/raneemabuhasan/cs460student/tree/main/vowscape)**

The live site includes the six venue captures; no installation or separate download is needed to explore them. Use a desktop browser with WebGL and hardware acceleration enabled. Captures are large and can take a moment to load. Imported venues and saved layouts stay in the browser on the device where they were created.

## What the project offers

- A venue collection with preview images, creator credits, license information, and links to the original captures.
- A 3D workspace built with Three.js and Spark, with orbit, look-around, fly, and bounded walking modes.
- Design tools to add and select furniture, flowers, decorations, and animated guests; move, rotate, resize, duplicate, and delete objects; and adjust guest appearance and animation. Tabletop decorations can attach to a table and move with it.
- Venue-specific layouts saved in the browser, plus JSON import and export for transferring or backing up an arrangement.
- A planner import prototype that saves a prepared SPZ capture, preview image, venue details, and basic scene settings in the current browser.
- A separate earlier procedural garden and reception pavilion prototype.

The captured locations are demonstrations, not listings of bookable wedding venues. Camera positions, floors, object dimensions, and boundaries are approximate scene units, not surveyed measurements.

## Requirements

- Node.js **22 or newer** and npm. Next.js itself requires Node.js 20.9 or newer; Node 22 is recommended for this project and its asset-preparation tools.
- A modern browser with JavaScript and WebGL enabled. A desktop browser with hardware acceleration is recommended for the 3D scenes; large captures can take time and memory to load.
- Git to clone the repository. Python 3 is needed only if you prepare capture files from their original downloads.
- Internet access to clone the repository and install dependencies. The separate legacy prototype also loads Three.js from a CDN.

No database, backend service, API key, or environment file is required for the current local prototype.

## Download and run locally

1. Clone the repository and enter the project directory:

   ```sh
   git clone https://github.com/raneemabuhasan/cs460student.git
   cd cs460student/vowscape
   ```

   If you downloaded the repository as a ZIP, extract it and open a terminal in its `vowscape` folder instead.

2. Install the locked dependencies:

   ```sh
   npm ci
   ```

3. Add the 3D capture files as described below. The homepage and venue cards can be viewed without them, but a captured venue cannot render its scene until its corresponding file is present.

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000). If port 3000 is already in use, use the local URL printed by Next.js. Stop the server with `Ctrl+C`.

### Required 3D capture files

The six optimized capture files are large and are intentionally excluded from Git. Download `vowscape-venue-captures.zip` from the [venue captures release](https://github.com/raneemabuhasan/cs460student/releases/tag/venue-captures), then extract it. Copy the six `.spz` files from the extracted folder into `vowscape/public/captures/` (the folder already contains the corresponding license files). Restart the development server if it is running. The filenames must be exactly as listed below. The archive also includes the license files and attribution information; keep these with the captures when sharing them.

Alternatively, download the original source archives and prepare the files locally using the linked instructions.

| Venue                            | File                       | Source and preparation                                                       |
| -------------------------------- | -------------------------- | ---------------------------------------------------------------------------- |
| Capitoline Museum Courtyard      | `capitoline-courtyard.spz` | [Capitoline source and conversion instructions](docs/assets/CAPITOLINE.md)   |
| Henryków                         | `henrykow.spz`             | [Additional venue sources and preparation](docs/assets/ADDITIONAL-VENUES.md) |
| London Museum of Natural History | `scene-b82db830.spz`       | [Additional venue sources and preparation](docs/assets/ADDITIONAL-VENUES.md) |
| Tullynakill Church               | `tullynakill-church.spz`   | [Additional venue sources and preparation](docs/assets/ADDITIONAL-VENUES.md) |
| Lake Brienz                      | `lake-brienz.spz`          | [Additional venue sources and preparation](docs/assets/ADDITIONAL-VENUES.md) |
| Church ruin                      | `church-ruin.spz`          | [Additional venue sources and preparation](docs/assets/ADDITIONAL-VENUES.md) |

Each venue needs only its own capture to load; all six are needed to try every captured venue. The original source archives, if used, may require a SuperSplat account. Follow the asset preparation documents for conversion, attribution, licenses, and checksums. Keep the accompanying `*.LICENSE.txt` files in `public/captures/`; the capture loader requires a recorded license. The Church ruin capture has a CC BY-NC-SA license, unlike the CC BY captures.

If a capture is missing or fails to load, check the filename, location, browser console, and network requests; the preview image alone is not the 3D asset. The legacy garden can be opened separately without these capture files.

## Using the prototype

1. From the homepage, choose **Explore venues**. Open **Details & credits** for a venue's source and license.
2. Choose **Explore in 3D** on a venue card and wait for its capture to load. Use the camera controls to orbit, look, fly, or walk within the configured area. Keyboard and on-screen controls are available; focus the viewer before using keyboard movement.
3. Open **Design tools**, add an object, and select it in the scene or the object list. Drag in Move mode, use the rotation ring in Rotate mode, or enter position and rotation values. Use the size control, Grid and Snap, Duplicate, and Delete as needed. Select a guest to edit its animation and appearance.
4. In the **Layout** tab, save or load a layout in this browser, or export/import JSON. Layouts are associated with a venue. A JSON file contains the arrangement, not the venue capture or object assets; another machine needs the same project assets and venue ID. Browser storage is device- and browser-specific and can be cleared, so export a JSON backup when needed.

### Test the planner import

1. In the menu, choose **For planners → Import a venue**. Download the sample capture and preview using the links on that page. These small sample files are included in the repository; unlike the larger venue captures, they do not need a separate download. The sample is an original, synthetic garden created for this prototype, not a real venue.
2. Select `planner-sample.svg` under **Preview image** and `planner-sample.spz` under **Prepared SPZ capture**. Enter a venue name and location, use `VowScape project` as creator and `Project sample` as license, and confirm permission. Leave the sample floor height and X rotation at `0`.
3. Select **Save**. VowScape checks that the capture renders, saves it in the browser, and opens the scene. Orbit or zoom to inspect the sample, then open Design tools to add and arrange objects. Imported captures use an approximate default editing area and start with an empty layout.
4. Return to **Explore venues** to find the card under **Your imported venues**. Refresh the page to check it persists. Save a layout in the editor and reopen it in the same browser to test persistence. **Remove** deletes the imported venue, capture, and associated saved layout after confirmation.

The form accepts gzip-compressed `.spz` captures and a PNG, JPEG, WebP, or SVG preview. Other captures can use different coordinate systems: the default camera and fixed editing bounds are approximate. Set the floor height, X rotation, and optional starting-camera coordinates before saving. There is no interactive preview or settings editor before saving; open the saved venue to inspect it, and remove and re-import it to change those settings. An imported venue supports orbit and the design tools, but not bounded walking. A corrupt or incompatible capture can still fail when Spark decodes it; remove the venue and import a valid file if that happens. Imported venues remain in the browser on the device where they were created. Nothing is uploaded to a server or shared with other users, and browser storage can be cleared or run out of space.

## Routes

| Route                                     | Purpose                                                              |
| ----------------------------------------- | -------------------------------------------------------------------- |
| `/`                                       | Homepage and project introduction                                    |
| `/venues`                                 | Venue collection                                                     |
| `/editor?venue=capitoline-courtyard`      | Example 3D workspace; other venue IDs are defined in `lib/venues.ts` |
| `/planners/import`                        | Browser-local planner venue import                                   |
| `/legacy/procedural-prototype/index.html` | Earlier garden and pavilion prototype                                |

## Technical overview

The application uses Next.js and React for pages and UI, Three.js for 3D interaction and objects, and Spark for rendering Gaussian-splat captures. `lib/venues.ts` and `lib/viewer/venue-captures.ts` define venue data and capture configuration. The viewer loads client-side; `lib/viewer/` contains the scene, controls, placement rules, object management, and local layout storage. Venue preview images and models are in `public/`; capture binaries are supplied separately.

Walking uses configured flat-floor and obstacle proxies, not reconstructed terrain or imported collision data. Fly mode is unconstrained and can leave the scene or pass through walls. Surface alignment, realistic occlusion, precise dimensions, and performance vary by venue and device. Raw photo/video reconstruction, server uploads, accounts, cloud sharing, booking, and payments are not implemented.

## Project checks

From the `vowscape` directory:

```sh
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm run test:viewer   # Automated viewer and UI tests
npm run build         # Production build
```

The typecheck command generates current Next.js route types before checking the project. If generated types from a deleted route persist locally, remove the stale `.next` build output and run the command again.

For a local build matching GitHub Pages, run `NEXT_PUBLIC_BASE_PATH=/cs460student npm run build -- --webpack`. The output is a static site in `out/`. GitHub Actions downloads the venue archive from the release, verifies its checksum, builds the site with that base path, and deploys it to Pages. Imported venues and saved layouts remain local to each visitor's browser.

Object preview images can be regenerated with `npm run previews:generate`; venue preview generation uses `npm run previews:venues`. These optional tools require a local Chrome/Chromium installation, and venue previews also require the corresponding capture files. See [additional venue documentation](docs/assets/ADDITIONAL-VENUES.md) for details.

## Credits and asset records

- Captured venue creator, source, license, optimization, and checksum records: [Capitoline](docs/assets/CAPITOLINE.md) and [additional venues](docs/assets/ADDITIONAL-VENUES.md). Per-venue license files are in `public/captures/`.
- The application adapts the [React Bits Portfolio template](https://github.com/DavidHDev/rbp-portfolio); see [template provenance](docs/TEMPLATE_SOURCE.md).
- Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), [Three.js](https://threejs.org/), and [Spark](https://sparkjs.dev/). UI components and icons include Cojeev and Hugeicons Animated adaptations.
- The earlier procedural prototype is preserved under `public/legacy/procedural-prototype/`. This project and its documentation were developed with Codex assistance.
