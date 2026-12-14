# VowScape

A CS460 final project: a web application for planning destination weddings remotely. Wedding planners share captured venues, and couples explore those spaces and imagine their wedding arrangements without traveling there.

**Prototype journey: Browse venues → explore a real venue in 3D → arrange a wedding → save the layout.**

Submission deadline: **December 10, 2026**.

## Status and scope

The Next.js boilerplate now provides a responsive landing page, a venue catalog covering all six README candidates plus the legacy reference, with source links and verification labels, a planner information page, a disabled planned import form, and a browser-only Three.js editor foundation. It adapts actual source from [React Bits Portfolio](https://github.com/DavidHDev/rbp-portfolio); see [template provenance](docs/TEMPLATE_SOURCE.md). No Vite application is used.

The procedural Three.js garden and reception pavilion remain runnable at `/legacy/procedural-prototype/index.html`, and the original root `index.html` is retained. **All six catalogue captures now load through Spark with authentic card previews, bounded flat-floor walking, and the same object editor.** The editor includes procedural furniture and flowers, imported GLB decorations, standing male/female characters with explicit dance controls, direct object dragging, a full rotation ring, uniform panel scaling, tabletop attachments, duplication/deletion, browser saving/loading, and JSON import/export. Each venue has its own camera, floor proxy, editing bounds, and saved layout. Terrain-aware walking, measured real-world scale, imported GLB characters, planner capture import, and cloud sharing remain planned. See [Additional captured venues](docs/assets/ADDITIONAL-VENUES.md) for source records, local asset setup, calibration, and verification.

### Run the new application

```sh
npm install
npm run dev
```

Open http://localhost:3000. Routes: `/`, `/venues`, `/planners`, `/planners/import`, `/editor?venue=capitoline-courtyard`, and `/legacy/procedural-prototype/index.html`. The legacy scene uses Three.js from jsDelivr and requires internet access. Use `npm run typecheck`, `npm run lint`, and `npm run build` for checks. The new UI has no shader, portrait morph, physics chips, or smooth-scroll interception.

The December 10 acceptance journey below remains the target; this boilerplate does not satisfy the final demo acceptance yet.

Boilerplate validation (December 7): TypeScript, ESLint, and the production build passed with Next.js 16.5.1. Dependency installation reported zero audit vulnerabilities. Legacy HTML and all three checkpoint images were verified identical to the originals. See the viewer foundation notes below for current checks and remaining validation.

The demonstration will use downloadable SuperSplat captures with appropriate licenses and attribution. Sample environments must be labeled accurately, rather than presented as bookable wedding venues. Start with one proven venue; add a second only after the main journey works.

### Additional captured venues

Henryków, Tullynakill Church, Lake Brienz, the London Museum of Natural History, and Church ruin now have local optimized captures and authentic rendered card previews. Each uses the same camera controls and editor as Capitoline, with scene-specific floor proxies, editing bounds, start positions, and table presets. The London scene retains its original `scene-b82db830` identifier. Sources, license records, checksums, preparation commands, calibration notes, and browser checks are documented in [Additional captured venues](docs/assets/ADDITIONAL-VENUES.md). Capture binaries remain Git-ignored and must be supplied separately for another checkout or deployment.

### Object catalogue thumbnails

The object catalogue and selected-object panel use static WebP renders in `public/previews/`. These are generated from the editor’s actual GLB and procedural models, with separate standing male and female character previews. Opening the catalogue loads only these small images; it does not load GLBs or create extra WebGL renderers. The original SVG drawings remain as an image-error fallback.

Run `npm run previews:generate` after changing a model, its default appearance, or the dinner configuration. The script uses a temporary local server and an isolated headless Chrome profile, renders each object sequentially with automatic camera framing, and writes optimized 640 × 416 WebP files. It requires Chrome/Chromium; set `CHROME_BIN` if it is installed at a nonstandard path. The rendering setup is in `scripts/previews/render-object.ts`. Existing GLBs are read without modification, and the script does not load the venue capture.

### Optimized Capitoline asset and browser integration

A local SPZ v3 copy is now prepared at `public/captures/capitoline-courtyard.spz`: 102.28 MB versus the original PLY's 1,179.61 MB (91.33% smaller). It retains all 4,998,324 splats and three harmonic bands; compression uses lossy quantization. The original downloaded ZIP is preserved and checksum-verified. [Conversion details, attribution, reproduction, and limitations](docs/assets/CAPITOLINE.md); [checksum manifest](docs/assets/capitoline-courtyard.json). The Capitoline editor now loads this file with Spark. Chrome inspection confirmed upright rendering and camera changes from orbit/zoom. An approximate floor and conservative walking bounds are configured; measured scale, furniture placement, terrain-aware collision, and broader device/performance testing remain pending. Large capture binaries are ignored by Git and must be supplied separately for other checkouts/deployment.

### Dinner layout and Design tools

Capitoline now includes one continuous ivory dinner table with walnut chair frames and sage seat cushions: 12 seats along each side plus one at each end, **26 total**. The original procedural model is in `lib/viewer/dinner-layout.ts`; it uses shared geometry and instanced chair/frame parts to keep draw calls low. It is added to the existing `wedding-objects` group beside Spark's capture layer. The splat asset and legacy scene are unchanged.

The **Design tools** sidebar contains **View dinner layout / arrangement**, add controls for the table-and-26-chairs group, floor-standing flowers, an arch, and an original skinned dancing guest. Press an object to select it, drag it directly to move, use the full rotation ring to turn it, resize it in the panel, duplicate/delete it, or restore the venue’s dinner preset. Editing switches to Design mode. Table and chairs move together. Bounds and obstacle checks reject invalid placement, and walking footprints update as objects move.

**Save layout in browser** and **Load saved layout** use IndexedDB for this venue on this browser. JSON export/import transfers validated layout descriptions, not capture assets. Invalid or overlapping imports leave the current arrangement intact. The guest is an original character authored in code with 16 bones, normalized vertex weights, and real `SkinnedMesh` deformation. Selected guests support idle/dance crossfades, pause/resume, 0.25–2× speed, independent outfit colors, and a skeleton overlay. Animation settings persist in browser saves and JSON; existing version-1 layouts remain supported. Each guest owns its skeleton, mixer, geometry, and materials. Plates, decorative lights, imported GLB characters, and cloud sharing remain planned.

Approximate dimensions and floor alignment are visualization aids, not measured venue dimensions. Broader terrain alignment, touch interaction, all-angle occlusion, and device/performance testing remain pending. Run `npm run test:viewer` for camera, transfer, furniture, placement, animation, disposal, JSON, and local persistence regressions.

### Bounded courtyard walking and future imports

Capitoline starts in **Walk (bounded)**. Use **W/A/S/D** with the viewer focused, or the forward/back/strafe buttons. Drag, use arrow keys, or the look buttons to turn and tilt. Eye height stays fixed on an approximate floor; looking upward does not make the user fly. Reset stops movement and returns to the configured walk start. Entering Walk from outside its allowed area returns to a safe start. Orbit, Look around, and Fly remain available.

The proxy uses floor Y=0.85, eye height=1.5, and camera radius=0.25 in **approximate scene units, not measured meters**. The open-courtyard bounds and conservative north-wall relief keep-out boxes are stored with the venue in `lib/venues.ts`. Geometry samples indicated paving heights around 0.70–0.95, including a lower central drain; we deliberately use one flat floor. See [calibration notes](docs/assets/CAPITOLINE.md) and [top-down calibration sample](docs/assets/capitoline-walk-calibration.png). This prototype does not follow slopes, climb stairs, jump, or use imported source voxel collision.

For every future PLY import, retain the capture, license, and source, then configure orientation, approximate scale, floor/eye height, safe start, bounds, and obstacle proxies before enabling Walk. `CaptureConfig.walk` is optional; only configured captures expose Walk. The planned import form still performs no actual import. Full voxel/collision-mesh integration is a later upgrade to this workflow, not something automatically extracted by the current importer.

Camera and transfer regression checks:

```sh
node --experimental-strip-types --test tests/look-controls.test.mjs tests/fly-controls.test.mjs tests/walk-controls.test.mjs tests/fetch-capture.test.mjs
```

Fourteen tests cover camera math/input lifecycle, fixed walk height, bounds, obstacle tunneling, safe starts, and cancellable asset transfer. TypeScript, lint, and production build pass. Chrome inspection confirmed the selected Walk mode, available controls, and an upright eye-height start; extended browser collision/route traversal and device testing remain pending.

### Free exploration

Choose **Fly / Explore** in the editor. Focus the viewer, then use **W/A/S/D** for forward/back/strafe, **Q/E** for down/up, and drag or arrow keys to look. On-screen movement buttons support mouse, keyboard, and touch activation. Choose Slow/Normal/Fast movement speed; **Reset view** stops held movement and restores the courtyard view. Movement follows the viewing direction. Fly mode has **no collision detection** and can pass through walls or leave the captured region. It is not floor-constrained walking. Changing modes, leaving canvas focus, changing tab visibility, and unmounting clear held keys.

The source SuperSplat viewer combines splat data with separate viewer settings, navigation, camera animations, post effects, and optional collision data. Our downloaded ZIP contains the PLY and license only; those viewer behaviors do not transfer with the PLY. Vowscape uses Spark in its editable Three.js scene rather than embedding the source viewer. Matching the source’s full terrain-aware walking still requires measured scale and compatible collision data; the bounded flat-floor proxy described above is available now.

Run camera regressions with:

```sh
node --experimental-strip-types --test tests/look-controls.test.mjs tests/fly-controls.test.mjs
```

Free movement direction, diagonal speed, elapsed-time movement, long-frame clamping, focus loss, key release, mode disable, reset stop, and disposal are covered by unit tests. Browser interaction and performance of Fly mode have not yet been manually rechecked.

### Looking upward inside the courtyard

In the Capitoline editor, choose **Look around**, then use **Look up/down/left/right**, drag the viewer, or focus the canvas and press the arrow keys. This rotates the camera at its current position, with pitch limited to ±85° to avoid flipping. **Orbit mode** returns to scene inspection; **Reset view** restores the initial camera. Look-around supports mouse and touch pointers and cleans up listeners/pointer capture on unmount. It does not implement walking or calibrated standing height, and cannot fill missing sky/roof detail in the source scan.

Camera math, pitch limits, disabled input, and listener/pointer-capture cleanup are checked with:

```sh
node --experimental-strip-types --test tests/look-controls.test.mjs
```

### Viewer foundation and Spark readiness

- Listing data lives in `lib/venues.ts`, separately from card components. Creator, license, source metadata review, download, walking, and capture status are recorded. Metadata review does not verify actual downloadable assets or reuse permission for a particular file.
- `/editor?venue=<id>` selects a listing. Unknown identifiers show an explicit not-found message. Capitoline loads its configured local capture; unintegrated listings render clearly labeled illustrative geometry.
- `components/viewer/viewer-loader.tsx` disables server rendering of the viewer. `venue-viewer.tsx` owns React UI/lifecycle; `lib/viewer/scene.ts` owns Three.js, camera, OrbitControls, lighting, resize observation, animation, and disposal. No browser API is used during server rendering.
- `lib/viewer/capture-layer.ts` prepares a separate Spark capture root beside the regular object root. Spark is dynamically imported only when loading an approved asset. Its loader requires a local `/captures/` file path plus a documented permission record. The optimized Capitoline SPZ is configured for runtime loading; webpage URLs are never passed to Spark, and no embedded viewer is used. Spark is initialized only for configured captures. The owned in-flight fetch is aborted on unmount; completed bytes are passed to Spark to avoid unhandled decoder-stream cancellations. Resources produced by late initialization are disposed. Chrome has shown procedural furniture alongside the capture; measured floor calibration remains pending.
- Pinned compatibility: `@sparkjsdev/spark@2.4.0` declares `three >=0.180.0`; we use `three@0.180.0` and matching `@types/three@0.180.0`. `npm ls` confirms Spark shares the same Three.js instance. These versions match the [Spark getting-started example](https://sparkjs.dev/docs/).
- `/planners/import` displays a disabled preview form. It performs no upload, validation, storage, or publishing. Capitoline Design tools are functional; capture import remains planned.
- Validation: TypeScript and ESLint pass; the production build compiles the browser-only viewer and Spark integration seam. Chrome inspection confirmed the selected editor title/credits, real Capitoline rendering, camera orbit/zoom changes, ready status, and working Design tools for adding table groups. Automated tests cover editing and persistence. The server returns the 102,277,191-byte asset. Automated WebGL failure/retry, resource-leak, reset/pointer-pan, mobile-resize, and performance benchmarking remain outstanding. A single matched offline original/SPZ visual comparison is documented in docs/assets/CAPITOLINE.md.
- Existing procedural prototype files remain unchanged. The new scene is a separate foundation, not a replacement for that reference.

## Recommended stack

| Layer                    | Framework or tool                       | Purpose                                                      |
| ------------------------ | --------------------------------------- | ------------------------------------------------------------ |
| Web application          | Next.js App Router + React + TypeScript | Venue pages, navigation, planner form, and editor interface  |
| Interface styling        | Tailwind CSS v4 + CSS                   | A consistent wedding-focused design with responsive layouts  |
| 3D rendering             | Three.js + Spark                        | Display Gaussian splat venues alongside editable 3D objects  |
| Furniture and characters | GLB/glTF models                         | Load furniture, flowers, and rigged guests                   |
| Character animation      | Three.js AnimationMixer                 | Play a guest’s dance animation                               |
| Object editing           | Raycaster + TransformControls           | Select, move, and rotate decorations                         |
| Prototype storage        | IndexedDB                               | Save imported files and wedding layouts in the browser       |
| Hosting                  | Static web hosting                      | Publish the application and its bundled demonstration venues |

Keep Three.js and Spark in a dedicated scene module mounted by React. React manages the interface; the scene module owns rendering, camera controls, asset loading, transforms, animations, and cleanup. Verify compatible Three.js and Spark versions during the first integration test.

## Prototype plan and remaining work

The plan below records the intended scope. Refer to the implementation status above for what currently works; not every item below is complete.

### 1. Venue discovery

Build a small catalog with venue cards containing a preview image, name, location, description, and an **Explore in 3D** button. Each listing references its splat asset and records its source URL, creator, license, and required attribution.

### 2. Venue exploration and walking

Spark loads the selected capture into Three.js. Provide orbit and zoom controls, useful preset views, and a **Walk / Design** mode switch. Walking is a priority for the immersive remote-visit experience; design mode supports overhead inspection and object editing.

Walking inspiration: [Muckross Abbey on SuperSplat](https://superspl.at/scene/eafc9cbd). Use it as an interaction reference, not an approved downloadable asset: the public page inspected on December 7 lists Share and Embed without a Download option, and reports approximately 713 MB and 32.8 million splats.

Prioritize venues that are **both downloadable and walkable**. Browse the [downloadable collection](https://superspl.at/search?features=downloadable) and [walkable collection](https://superspl.at/search?features=walkable), then check each candidate for both capabilities. The six user-selected candidates below form the initial shortlist; Capitoline is the December 10 implementation venue.

Venue selection checklist:

- Downloadable splat data in a format verified with our chosen Spark version.
- Explicit reuse license and saved attribution, including permission for any required modifications.
- Open, mostly empty space for wedding arrangements and good detail at pedestrian viewpoints.
- A level, usable floor and manageable file size/performance on the presentation laptop.
- Prefer available collision data; confirm its download availability and reuse terms separately.

**Walk mode is application behavior, not a feature automatically preserved in a downloaded splat.** SuperSplat uses collision data for its walking experience. Its collision files and viewer controls do not automatically work in Spark. We must implement our own navigation and compatible collision handling.

For the deadline prototype, use first-person camera movement at a fixed eye height over a manually configured flat floor, with explicit movement bounds and simple invisible wall/obstacle colliders. Include a reset-view control and disable object-transform controls while walking. This limited approach does not support arbitrary stairs or uneven terrain. Full collision-data conversion, slopes, and stairs are stretch work.

Each venue requires one-time configuration: orientation, approximate scale, floor height, initial camera position, walk starting point, movement bounds, and an object-placement area. A splat alone does not reliably supply a usable floor or real-world measurements. Do not present approximate dimensions as measured venue dimensions.

### Venue shortlist

User-selected source captures for potential demonstration venues. Public-page metadata checked December 7, 2026; file sizes below are platform-reported, not measured downloads. These are sample environments, not claims of wedding availability or booking partnerships.

| Candidate / source                                                          | Creator           | Download / license shown  | Reported size / splats | Next check                                                                                                                                       |
| --------------------------------------------------------------------------- | ----------------- | ------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Capitoline Museum Courtyard, Rome](https://superspl.at/scene/5ab604fa)     | artfletch         | Download; CC BY 4.0       | 68.77 MB / 5M          | Local SPZ loaded and visually checked in Spark; bounded walking configured; measured scale, full collision, and placement remain pending.        |
| [Henryków 15 XI 2026](https://superspl.at/scene/5719bc6d)                   | mccornik          | Download; CC BY 4.0       | 401.29 MB / 11.3M      | Inspect placement area and walking; assess loading and memory costs.                                                                             |
| [Scene b82db830](https://superspl.at/scene/b82db830)                        | Unverified        | Unverified                | Unverified             | Public page could not be retrieved; verify title, license, download, and walking before use.                                                     |
| [Tullynakill Church – Newtownards [HQ]](https://superspl.at/scene/98a692d5) | the-cyber-captain | Download; CC BY 4.0       | 206.2 MB / 4M          | Inspect floor, walking, and placement space; test performance.                                                                                   |
| [Lake Brienz, Switzerland](https://superspl.at/scene/8382bc2c)              | eggman            | Download; CC BY 4.0       | 66.9 MB / 3M           | Second initial test candidate; inspect level land and placement space.                                                                           |
| [Church ruin (24M SH2)](https://superspl.at/scene/2a91c8c0)                 | notcows           | Download; CC BY-NC-SA 4.0 | 616.88 MB / 23.9M      | High-detail alternative; test loading/memory, walking, and placement space. Noncommercial/share-alike license differs from the CC BY candidates. |

Walking and downloadable collision data have **not yet been verified for any of these six captures**. A Download label does not confirm a Spark-compatible format or include walking behavior. Before integration, inspect the download dialog, save the exact license and creator credit, test the actual asset in Spark, and configure movement/placement surfaces. Record modifications in the attribution if assets are cropped or optimized. Downloads may require a SuperSplat login.

The Church ruin capture is a higher-detail retrain of [Church ruin, Ireland](https://superspl.at/scene/55f49e43); investigate that source as a potentially lighter alternative rather than assuming its size or license. Preserve the CC BY-NC-SA license and check its terms before distributing adaptations or using the asset commercially.

Start by testing the Capitoline Museum Courtyard and Lake Brienz because their reported file sizes are smaller than the other verified candidates; final selection depends on visual quality, usable space, and laptop performance.

### 3. Wedding design editor

Provide a small asset library:

- Table and chair
- Flower arrangement
- Wedding arch
- Dancing guest

Users click the placement floor to add an item, then select it to move, rotate, duplicate, or delete it. Use GLTFLoader for models and AnimationMixer for the rigged guest’s dance animation. Record licenses for models and animations.

An invisible floor supports raycast placement. Test shadow-catching surfaces, transparency, and occlusion between meshes and splats early; not every capture will work equally well. Match added-object lighting to the capture’s existing appearance. Realistic relighting of the captured venue is outside the initial scope.

### 4. Planner import interface

A **Create venue** form collects venue information, preview image, a processed splat file, source, and attribution. A setup screen adjusts scale, rotation, floor height, walking bounds, and camera position before previewing and saving the venue.

For this prototype, importing is local to the browser and persists in IndexedDB. It does not publish a venue to another person’s account. Raw-photo/video reconstruction is a separate step outside the website; the interface should explain that a processed splat file is required.

Validate supported file types and handle loading errors and browser-storage limits with clear messages. Imported third-party assets must have appropriate reuse permission.

### 5. Saved wedding layouts

Save the venue identifier and each added object’s model identifier, position, rotation, and scale, plus relevant animation state. Use a versioned layout schema. Provide JSON export/import so a layout can be transferred between browsers without accounts.

Keep large venue captures separate from small layout files. A transferred layout requires the same venue and model assets in the receiving browser; show a clear message if an asset is missing. Browser-local storage can be cleared and is not cloud backup.

## Backend expansion after the prototype

The full planner-to-couple platform needs authentication, cloud file storage, a database, and permissions for shared projects. Supabase is a candidate to evaluate later, after verifying current limits and costs. Shared accounts, cross-device venue publishing, booking, payments, automatic scan reconstruction, and production collaboration are outside the December 10 prototype.

## Build sequence

| Date        | Deliverable                                                                                                                                                                   |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| December 7  | Select a licensed capture; test Spark with one regular 3D object, limited walking, and the presentation laptop. Establish the React application after this feasibility check. |
| December 8  | Build venue discovery and the editor; implement placement, transforms, and one dancing character.                                                                             |
| December 9  | Add planner import, saving/export, credits, visual polish, and record the demo.                                                                                               |
| December 10 | Verify the complete journey and submission; reserve time for fixes.                                                                                                           |

First acceptance gate: one capture loads reliably, a table sits convincingly on its floor, camera movement works, and performance is usable. If full walking collision is too costly, retain the bounded flat-floor walkthrough and orbit mode. Preserve the existing procedural scene as a fallback.

Final demo acceptance: browse a venue, explore it, place and transform decorations, play a guest animation, save and reload the arrangement, and demonstrate a local planner import with asset credits visible.

## Technical references

- [Spark integration documentation](https://sparkjs.dev/docs/)
- [SuperSplat scene pages and downloads](https://developer.playcanvas.com/user-manual/supersplat/viewing/scene-page/)
- [SuperSplat collision and walking](https://developer.playcanvas.com/user-manual/supersplat/studio/collision/)
- [SuperSplat viewer controls](https://developer.playcanvas.com/user-manual/supersplat/viewer/controls/)
- [SuperSplat viewer embedding and collision inputs](https://developer.playcanvas.com/user-manual/supersplat/developers/embedding/)

## Existing procedural prototype

A CS460 final-project prototype built with Three.js, JavaScript, HTML, and CSS. Design a garden wedding and explore a connected glass-and-ivory reception pavilion.

## Current scenes

### Outdoor ceremony garden

The garden includes a floral ceremony arch, platform, stone aisle, ceremony seating, four reception table arrangements with centerpieces, greenery, trees, and string lights. The former outdoor dance-floor area is now lawn with a floral accent.

The reception pavilion sits behind and to the right of the ceremony area. Users can see it while exploring the garden, and a stone path connects the spaces. Both areas belong to the same Three.js scene.

### Connected reception pavilion

The pavilion features ivory framing, translucent warm-tinted windows, a pitched roof, pendant lights, and warm interior illumination. Its central wooden dance floor is reserved for future animated guests.

Click the entrance or its reception sign, or press **Enter reception**, to animate the camera into the reception view. The roof and front facade hide in this view to reveal the interior; side and rear windows remain visible. Press **Return to garden** to restore the exterior overview and building shell.

This is a camera transition to an interior cutaway view, rather than a first-person walking system.

## Controls

| Control                              | Action                                                     |
| ------------------------------------ | ---------------------------------------------------------- |
| Drag                                 | Orbit the camera                                           |
| Scroll                               | Zoom                                                       |
| Right-drag                           | Pan in the garden; disabled in reception view              |
| Table linen                          | Change the shared table-linen color                        |
| Flower palette                       | Change the shared flower accent color                      |
| Evening lighting / Daylight lighting | Switch scene lighting                                      |
| Reset view                           | Restore the default camera for the current area            |
| Layout view                          | Show the garden and pavilion from above; available outside |
| Enter reception / pavilion entrance  | Transition to the reception view                           |
| Return to garden                     | Return outside                                             |

## Run the legacy prototype standalone

From the `cs460student` directory:

```sh
python3 -m http.server 8050 --bind 127.0.0.1
```

Open [the preserved legacy prototype](http://127.0.0.1:8050/vowscape/public/legacy/procedural-prototype/index.html). If that port already has a server serving this directory, reuse it.

The prototype imports Three.js and OrbitControls version `0.170.0` from jsDelivr, so an internet connection is required. Use an HTTP server rather than opening the HTML directly.

## Implementation and status

The current venue is built from procedural meshes, shared materials, and object groups in `index.html`. Pavilion entrance picking uses a raycaster. Camera transitions interpolate the camera position and orbit target. No external character models or animation assets have been added yet.

Browser checks confirmed garden and pavilion rendering, color and lighting changes, button-based entry/return, and clicking the pavilion entrance. JavaScript syntax checks passed. Narrow-screen framing was inspected; broader device and viewport testing remains.

This paragraph describes the retained legacy prototype. The Next.js Capitoline editor now supports procedural object editing and skinned animated guests. Imported GLB guests and an explicit quaternion SLERP demonstration remain planned; code-authored skeletal skinning is implemented in the current editor.

## Project files

- [Preserved legacy prototype](public/legacy/procedural-prototype/index.html)
- [Original root prototype](index.html)
- [Template source and reuse notice](docs/TEMPLATE_SOURCE.md)
- [Detailed project plan](PROJECT_PLAN.md)
- [Pavilion exterior checkpoint](pavilion-exterior.png)
- [Pavilion interior checkpoint](pavilion-interior.png)
- [Earlier garden checkpoint](venue-preview.png) — shows the previous outdoor dance-floor layout, which the pavilion revision supersedes.

## References

- [Three.js](https://threejs.org/)
- [CS460 Lecture 19](https://slides.com/haehn/cs460_lecture19#/59)
- [DDDANCE.PARTY](https://dddance.party/) — inspiration for the planned dancing characters; its assets and code are not included in this prototype.

This prototype and documentation were developed with Codex assistance. Record attribution and licenses for additional assets and code as they are introduced, following course requirements.

### Character milestone 1

`lib/viewer/skinned-guest.ts` prepares an original stylized rig and compatible idle/dance clips directly in Three.js 0.180.0. No external character assets, textures, downloads, or animation licenses are required. The source was prepared with Codex assistance. Cylindrical arm, leg, and torso surfaces blend influences between adjacent bones; this replaces the previous rigid-part demo. Animation uses quaternion rotation tracks and a separate placement root. Each guest is built independently, rather than cloning a shared skeleton. Animated bounds refresh for picking, and deletion releases owned resources.

Try it in the Capitoline editor: **Design → Add male dancing guest** or **Add female dancing guest**, then use **Guest animation** to switch movement, pause, change speed or outfit color, and show the skeleton. Duplicate the guest to compare independent playback and colors. A conservative footprint reserves arm room during the dance.

This is the first character milestone. A dedicated SLERP pose demonstration, global party controls, additional dances, imported GLB loading, and a measured small-crowd performance pass remain next steps. Browser visual verification of this milestone remains pending; automated tests exercise deformation, independent skeletons/materials, pause behavior, crossfades, helper transforms, and persisted settings.

Female guests use the same 16-bone rig and animation controls, with shoulder-length hair and a sleeveless flared dress. The dress blends torso, hip, and thigh bone influences; it uses skeletal deformation rather than cloth simulation. The **Character** selector switches an existing guest between appearances, and **Dress color** changes the female outfit. Character choice persists through duplication, local saves, and JSON export/import. Layouts without a character choice retain the original male appearance.
