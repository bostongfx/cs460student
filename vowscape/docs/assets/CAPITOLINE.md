# Capitoline optimized capture

Original: **Capitoline Museum Courtyard**, by **David Fletcher (artfletch)**.
Source: https://superspl.at/scene/5ab604fa
License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
The downloaded license is retained verbatim in `public/captures/capitoline-courtyard.LICENSE.txt`.

## Assets and modifications

- Original ZIP remains unchanged in the user's Downloads folder. Its SHA-256 is recorded in `capitoline-courtyard.json`.
- Original PLY: 1,179,605,942 bytes (1,179.61 MB / 1,124.96 MiB).
- Optimized output: `public/captures/capitoline-courtyard.spz`, 102,277,191 bytes (102.28 MB / 97.54 MiB), **91.33% smaller** than the PLY.
- SPZ v3 compression using `@playcanvas/splat-transform@3.13.1`; quantization is lossy. All **4,998,324 Gaussians and 3 spherical-harmonic bands** retained. No crop, decimation, rotation, translation, scale change, or harmonic-band removal.
- SPZ v3 was chosen to match the SPZ versions exposed by the installed Spark 2.4.0 tooling. No framework or runtime dependency changes were needed; the converter is a development dependency.
- This reduces storage/transfer size. The scene still has about 5 million splats; Chrome rendered the capture; its tab reported roughly 805 MB during one observation (not a controlled memory benchmark). Loading-speed, FPS, and broader device benchmarks remain pending.
- The Capitoline editor now loads this capture through Spark. It applies a runtime 180° X rotation and starts at camera `[5,2,8]`, target `[-1,2,0]`. The original asset is not transformed. A bounded walking proxy is now configured (below). Measured scale and furniture placement remain uncalibrated; an editable procedural dinner-table preset is now overlaid.

## Reproduce

With Node >=22 and Python 3:

```sh
npm install
python3 scripts/optimize-capitoline.py '/path/to/Capitoline Museum Courtyard.zip'
```

The script reads the original ZIP, extracts only to a temporary directory, verifies the expected license, converts the PLY, validates the SPZ gzip integrity and payload length/count, checks the archive checksum again, and writes the provenance manifest. It refuses to overwrite an existing optimized capture. To validate and regenerate the manifest for the existing output:

```sh
python3 scripts/optimize-capitoline.py '/path/to/Capitoline Museum Courtyard.zip' --verify-existing
```

Direct conversion command used for this output:

```sh
node_modules/.bin/splat-transform --spz-version 3 /tmp/vowscape-capture-work/scene.ply public/captures/capitoline-courtyard.spz
```

## Verification and distribution

The gzip stream, SPZ v3 header, expected decoded payload size, Gaussian count, harmonic count, and original ZIP SHA-256 were checked. SplatTransform also reads back the output. Spark runtime loading and upright rendering were visually verified in Chrome; orbit and zoom camera changes were observed. Reset/pointer-pan, mobile resize, resource-leak, and failure/retry testing remain pending.

Capture binaries are ignored by Git. The license, checksum manifest, script, and this documentation can be versioned; another checkout needs the binary generated locally or retrieved separately. Decide asset hosting before deploying. Preserve creator attribution and indicate compression when sharing the optimized capture.

## Matched compression comparison

Two 1280×720 lossless WebP renders were created with SplatTransform 3.13.1 from the original PLY and SPZ, with the same renderer, camera and settings:

- [Original PLY render](capitoline-original.webp)
- [Optimized SPZ render](capitoline-optimized.webp)
- [Pixel-difference metrics](capitoline-quality-metrics.json)

Mean absolute RGB-channel difference: **3.49 / 255**; RMSE: **4.53 / 255**; PSNR: **35.00 dB**. Visible differences include modest color/texture changes. Geometry remains recognizable and detailed in this view. Foreground blur is present in both images and is not solely a compression artifact. One view does not establish quality across the whole scene or demonstrate browser FPS.

Reproduce each comparison render (replace INPUT and OUTPUT):

```sh
node_modules/.bin/splat-transform INPUT OUTPUT.webp --camera-pos -5,2,-8 --camera-target 1,2,0 --camera-up 0,1,0 --camera-fov 55 --resolution 1280x720
```

SplatTransform uses its own default camera-space convention (its PLY transform is a 180° Z rotation); the camera above corresponds to our runtime camera after the 180° X rotation. An authentic preview from the SPZ render is stored at `public/venue-previews/capitoline-courtyard.webp`. These renders are adaptations of David Fletcher's capture, CC BY 4.0, and retain that attribution.

## Bounded walking proxy

Capitoline defaults to Walk (bounded). The runtime camera uses a fixed eye height over a manually configured horizontal plane. This is not imported SuperSplat voxel collision and does not support gravity, jumps, stairs, or slopes.

Calibration method: sampled every 19th original PLY Gaussian, applied the same runtime 180° X rotation to its center, inspected a top-down XZ distribution and local height bands. The dominant courtyard paving bands lie around Y=0.70–0.95, with a lower central drain. [Calibration map](capitoline-walk-calibration.png) shows potential paving in green and near-floor vertical geometry in brown. These are scene units and exploratory classifications, not a reconstructed survey or measured dimensions.

Configuration in `lib/venues.ts`:

- Floor Y=0.85; eye height=1.5; circular footprint radius=0.25.
- Bounds: X=-10…8.8, Z=-6.4…6.4; conservative north keep-out strip Z=-6.4…-5.6 plus two relief-base setback boxes extending to Z=-5.1.
- Start XZ=[5,5], reset heading toward XZ=[-1,0].
- Perimeter statues and colonnade are deliberately outside the conservative allowed area. The proxy does not model every visible object.

Movement flattens the look direction onto the floor, normalizes diagonals, substeps movement to prevent crossing thin keep-out boxes, and slides along blocked axes. Looking up/down changes only orientation. No collision-safe claim applies to Fly mode. Unit tests verify these behaviors; Chrome showed the configured mode and plausible courtyard start. Extended traversal, actual obstacle alignment across all boundaries, and low-FPS/device testing remain to be completed.

Asset-transfer cleanup was also changed to own the cancellable fetch and pass complete bytes to Spark; this avoids surfacing decoder-stream AbortErrors during development reloads. Transfer tests cover progress, missing/truncated assets, and cancellation.

## Dinner ceremony preset

The procedural dinner layout is centered at XZ=[-1,0] on the configured Y=0.85 proxy. The table is 11.4 by 1.25 approximate scene units, with 12 inward-facing seats per side and 2 end chairs (26 total). Units are not measured venue dimensions. Original Three.js geometry supplies an ivory tabletop, walnut frames, and sage cushions; no external furniture assets are used. Lower leg geometry extends slightly below the approximate proxy to accommodate the scan's paving variation. This is not a calibrated per-foot terrain system.

The dinner group shares the scene with the SPZ and owns its GPU resources. Walk mode adds the table and chair footprints to the static keep-out list, and the existing spawn remains clear. A raised orbit viewpoint is available through View dinner layout. Chrome visually confirmed the table and chair rows with the real courtyard in the background. Detailed appearance, contact shadow, all-angle occlusion, and longer route/device tests remain future work. The Design tools sidebar now supports adding table groups, floor-standing flowers, arches, and procedural animated demo guests, with selection, movement/rotation, duplication/deletion, and preset restoration. Walking footprints update with edits. Venue-scoped IndexedDB save/load and validated JSON import/export are implemented. Plates, decorative lights, imported rigged characters, and cloud persistence remain planned.
