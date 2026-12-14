# Additional captured venues

The five additional catalogue captures use the same Three.js/Spark scene and design manager as Capitoline. Orbit, look, fly, bounded walk, direct object dragging, the full rotation ring, panel sizing, male/female characters, dance start/pause, tabletop attachments, duplication/deletion, browser storage, and JSON import/export are shared implementations. Layouts remain scoped to the venue identifier. Fresh additional venues start with no added furniture. A saved browser layout is restored normally, including a deliberately saved empty layout. The table dimensions and placement anchors below configure the Add table tool and calibration diagnostics; they do not seed the live scene.

## Assets and attribution

| Venue                                                                       | Creator                                                       | Source LOD | Runtime splats | SPZ size | License         |
| --------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------: | -------------: | -------: | --------------- |
| [Henryków 15 XI 2026](https://superspl.at/scene/5719bc6d)                   | rav (https://superspl.at/user/mccornik)                       |          3 |      1,416,752 | 26.39 MB | CC BY 4.0       |
| [Tullynakill Church - Newtownards [HQ]](https://superspl.at/scene/98a692d5) | Christopher Kerr (https://superspl.at/user/the-cyber-captain) |          1 |      1,999,676 | 50.74 MB | CC BY 4.0       |
| [Lake Brienz, Switzerland](https://superspl.at/scene/8382bc2c)              | EggMan28 (https://superspl.at/user/eggman)                    |          1 |      1,498,725 | 25.01 MB | CC BY 4.0       |
| [London Museum of Natural History](https://superspl.at/scene/b82db830)      | EggMan28 (https://superspl.at/user/eggman)                    |          1 |      1,493,938 | 25.77 MB | CC BY 4.0       |
| [Church ruin (24M SH2)](https://superspl.at/scene/2a91c8c0)                 | cows (https://superspl.at/user/notcows)                       |          4 |      1,495,353 | 27.31 MB | CC BY-NC-SA 4.0 |

The official download archives are retained unchanged in Downloads. Their licenses are copied verbatim into `public/captures/<venue-id>.LICENSE.txt`; each adjacent JSON manifest in this directory records archive/output checksums, original LOD counts, selected LOD, compression, and validation. Lower-detail source levels were selected to keep these scenes around 1.4–2 million splats each, then quantized to SPZ v3. This is a lossy adaptation, not a full-resolution or lossless copy. No geometry was cropped or transformed in the stored assets. The church-ruin adaptation retains CC BY-NC-SA 4.0; its noncommercial and share-alike requirements differ from the other captures.

## Reproduce the local captures

After downloading each source archive using its official Download button:

```sh
python3 scripts/prepare-venue-capture.py '/path/Henryków 15 XI 2026.zip' --id henrykow
python3 scripts/prepare-venue-capture.py '/path/Tullynakill Church - Newtownards [HQ].zip' --id tullynakill-church
python3 scripts/prepare-venue-capture.py '/path/Lake Brienz, Switzerland.zip' --id lake-brienz
python3 scripts/prepare-venue-capture.py '/path/London Museum of Natural History.zip' --id scene-b82db830
python3 scripts/prepare-venue-capture.py '/path/Church ruin (24M SH2).zip' --id church-ruin
```

The script selects the first published LOD with at most 2,000,000 splats (override with `--max-splats`), uses the installed SplatTransform 3.13.1 converter, verifies gzip/header/payload/count and decoded finite values, checks that the original archive is unchanged, and refuses to overwrite an existing capture. No login credentials or signed download URLs are stored.

Capture binaries are intentionally ignored by Git, as with Capitoline. Another checkout or deployment must supply these local SPZ files separately. Previews, licenses, manifests, configuration, and scripts can be versioned. Only the selected venue is loaded into the editor; the catalogue loads images.

## Cameras and floor proxies

`lib/viewer/venue-captures.ts` holds the camera, floor, start position, editing bounds, and table preset for each scene. It applies the same 180-degree X runtime rotation as Capitoline. Public source-viewer camera X/Z coordinates are inverted to match this orientation, with scene-specific starting fields of view. Large overview cameras retain sufficient orbit distance instead of being clamped to the old 70-unit limit.

Floor calibration used sampled decoded Gaussian centers, local height bands, overhead views, and renders of the actual table overlaid on the capture. These are conservative horizontal editing/walking proxies, not reconstructed terrain or measured real-world dimensions. They do not implement stairs, uneven ground, or imported SuperSplat collision data.

- **Henryków:** a lawn within the garden hedges; table centered at `[40.5,19]`, floor Y `2.4`. The hedge crossing found in the initial placement was removed by narrowing the editing bounds.
- **Tullynakill:** a compact area inside the roofless church, away from the grave rows; table centered at `[5,-3.5]`, floor Y `0.25`. Four keep-out boxes approximate wall corners. Its shorter table fits the smaller interior. The editing camera uses a high angle to avoid foreground walls and tree branches.
- **Lake Brienz:** the paved promenade; table centered at `[-4,-12]`, floor Y `-0.45`. The allowed rectangle excludes the lake and the building edge.
- **London Museum:** the paved forecourt; table centered at `[0,20]`, floor Y `0.08`. The original catalogue ID `scene-b82db830` is retained so links and saved-layout identities stay compatible.
- **Church ruin:** the clear inner aisle; table centered at `[2,-1]`, floor Y `0`. A shorter table leaves room for added characters; a corner keep-out box and bounded area keep the editing proxy inside the walls.

## Previews and runtime checks

```sh
npm run previews:venues
# Regenerate one scene plus placement diagnostics and shared-editor checks:
npm run previews:venues -- henrykow --calibrate --verify
```

This extends the existing headless thumbnail generator. Card images are rendered from local SPZ bytes through the same Spark capture layer, with an explicit wait for asynchronous depth sorting. Empty previews fail validation. Hardware-backed Metal rendering is used for venue previews on macOS; object thumbnails retain the existing portable renderer. Chrome/Chromium and local capture files are required.

`--calibrate` writes placement and overhead diagnostic images here. `--verify` runs the actual shared `createVenueScene` in a real browser, exercises its camera modes and design-manager operations, checks browser save/load and JSON round-trips, and saves `<venue-id>-editor.webp` screenshots plus `venue-controls-verification.json`. These are functional checks, not FPS or exhaustive terrain-collision benchmarks.

Automated tests additionally check each venue’s preset placement, clear walking spawn, standing character defaults, selection, rotation mode, size, dancing, duplication/deletion, tabletop attachment, JSON reload, and cross-venue import rejection.
