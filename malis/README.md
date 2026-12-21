# MALIS: Malaria Labeling and Inspection System

**Open the web app:** <https://serink123.github.io/cs460student/malis/>

> This is a research experiment, not a medical tool. Its predictions must be checked by a person.

## Description

MALIS finds malaria-related objects in microscope photos of thin blood smears and lets a person correct them.
It has two parts:

- **A YOLO11n detection model**, trained on 1,003 labelled photos from Uganda.
- **A web app** where you open photos, see the model's boxes, fix them, and export the labels as YOLO TXT or JSON.
  The model runs in the browser (converted to ONNX), so nothing needs to be installed and photos never leave
  your computer. The viewer is drawn with Three.js and custom GLSL shaders.

The model detects four classes:

| ID | Class | Test mAP50 |
|---|---|---|
| 0 | Trophozoite | 0.153 |
| 1 | WBC (white blood cell) | 0.692 |
| 2 | Parasitized cell | 0.872 |
| 3 | Artifact | 0.259 |
| | **All** | **0.494** |

It works well on parasitized cells and reasonably on white blood cells, but often misses trophozoites and artifacts.
Full scores: [source/runs/baseline_test/eval_test.md](source/runs/baseline_test/eval_test.md).

**Data:** the 1,003 Uganda thin-smear photos (`Thin_Uganda`) from the
[Lacuna Malaria Datasets](https://doi.org/10.7910/DVN/VEADSE), taken with smartphones on a microscope at Kiruddu
National Referral Hospital and labelled by its microscopists. The dataset's Ghana parts were left out: thick smears
have no intact red cells (so no *Parasitized cell* class), and the Ghana thin smears are boxed around the parasite
only, which doesn't match the Uganda labels.

**This folder:** `index.html`, `assets/` and `model/` are the built website that GitHub Pages serves;
`source/` holds all the code.

## Installation

**To use the web app:** nothing. Open the link above.

**To run the web app on your computer** (Node.js 20 or newer):

```bash
cd source/app/frontend
npm install
npm run dev        # then open http://localhost:5173
```

**To use or train the model in Python** (Python 3.13 was used):

```bash
cd source
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Usage

### The web app

Drop one or more photos onto the page (the photos in `source/samples/images/` work well).

- **Boxes:** each box shows its class and confidence. A slider per class hides boxes below a cutoff (`H` shows all).
- **Editing:** click to select, drag to move or resize, `1`–`4` to change class, `Del` to delete, `N` to draw a box.
  `⌘Z` undoes. Scroll to zoom, drag or hold `Space` to pan.
- **Export:** saves the boxes on screen as YOLO TXT (same format as the training labels) or JSON.
  *Import labels…* loads an export back, and edits are autosaved in the browser.
- **Display:** brightness, contrast, stain view (`S`), edges (`E`) and a heatmap of predictions (`M`).
  These change only the screen, never the exports.

### The model in Python

From `source/`:

```python
from ultralytics import YOLO

model = YOLO("runs/baseline/weights/best.pt")
results = model.predict("my_photo.jpg", imgsz=1024, conf=0.25)
```

Always use `imgsz=1024` (the training size) and pass the whole photo, without cutting it into tiles.

### Train it yourself

All commands run from `source/`.

1. **Get the data:** download `Thin_Uganda.rar` (about 730 MB) from the
   [dataset page](https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/VEADSE)
   and extract it so the photos are in `Uganda/Thin_Uganda/images/` and the labels in `Uganda/Thin_Uganda/Labels-CSV.csv`.
2. **Prepare the dataset:**
   ```bash
   python scripts/rebuild_labels.py   # fix the labels (the original YOLO files are wrong)
   python scripts/build_dataset.py    # build dataset/ and dataset/data.yaml (run this on every new computer)
   ```
3. **Train:**
   ```bash
   yolo detect train model=yolo11n.pt data=dataset/data.yaml epochs=50 imgsz=1024 batch=8 device=mps seed=0 name=baseline project=runs
   ```
   Use `device=0` for an NVIDIA GPU or `device=cpu` otherwise (very slow).
4. **Evaluate:**
   ```bash
   python scripts/evaluate.py --model runs/baseline/weights/best.pt --split test --name baseline_test
   ```
5. **Update the web app:** convert the new model with `python scripts/export_web_model.py`
   (needs `pip install onnx onnxslim`), run `npm run build` in `app/frontend`, and copy `dist/` into this folder.

## Visuals

### The viewer

The same photo in MALIS with different shader effects turned on (screen only; exports are unchanged):

| | |
|---|---|
| ![Model predictions on the plain photo](images/viewer-predictions.png) | ![Edge-detection overlay](images/viewer-edges.png) |
| Model predictions | Edge detection (`E`) |
| ![Edges with the confidence heatmap](images/viewer-edges-heatmap.png) | ![Edges and heatmap on a darkened photo](images/viewer-edges-heatmap-dark.png) |
| Edges and confidence heatmap (`M`) | Edges and heatmap, photo darkened |

Training curves (loss and validation scores over 50 epochs):

![Training curves](source/runs/baseline/results.png)

Precision–recall curve per class on the test set:

![Precision-recall curve](source/runs/baseline_test/BoxPR_curve.png)

### Computer graphics 

| Concept | How it is used ([source/app/frontend/src/gl/](source/app/frontend/src/gl/)) |
|---|---|
| Scene and camera | orthographic camera, one world unit = one image pixel; zoom and pan move the camera; rendering on demand |
| Transformations | screen ↔ image through the camera matrices; zoom about the cursor |
| Textures | the photo as a mipmapped texture; true pixels shown above 200 % zoom |
| Shaders | brightness, contrast, gamma, grayscale, stain separation, colour map, edge and heat overlays |
| Instancing | all box outlines drawn in one call; lines stay the same width at any zoom |
| Multi-pass rendering | render-to-texture Gaussian blur → sharpening, and Sobel edges |
| Picking | boxes and handles drawn with their ID as colour into a 1×1 target under the cursor |
| Colour | Beer–Lambert stain separation, histogram equalization, colour-blind-safe class colours |
| Information visualization | heatmap: one Gaussian per prediction, weighted by confidence, summed with additive blending |
| Animation | eased camera fly-to when a box is picked from the list |

## Future improvements

- **Better recall on small classes:** trophozoites and artifacts are often missed. More labelled examples,
  a larger model (e.g. YOLO11s) or class-balanced training could help.
- **Retrain on corrected labels:** use the boxes people fix and export in MALIS as new training data.
- **Thick smears:** train a separate model for thick-smear slides.
- **Faster in-browser predictions:** run the model on the GPU with WebGPU where the browser supports it.
- **Batch export:** export the labels of all open photos at once.

## Authors and Acknowledgement

**Author:** Serin Kitery

**Acknowledgements:**

- The [Lacuna Malaria Datasets](https://doi.org/10.7910/DVN/VEADSE) by the Makerere AI Lab (Makerere University),
  published on Harvard Dataverse under CC BY 4.0, and the microscopists at Kiruddu National Referral Hospital who labelled the photos.
- [Ultralytics YOLO](https://github.com/ultralytics/ultralytics), [ONNX Runtime Web](https://onnxruntime.ai/),
  [Three.js](https://threejs.org/) and [React](https://react.dev/).
