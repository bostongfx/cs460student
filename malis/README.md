# MALIS — malaria annotation tool

Open it: <https://serink123.github.io/cs460student/malis/>

A web app for microscope photos of thin blood smears: a YOLO model suggests boxes around parasites, white
blood cells and artifacts, you correct them, and export the labels as YOLO TXT or JSON. The model runs in the
browser (ONNX Runtime Web), so no server is needed and photos never leave your computer.

## What is in this folder

- `index.html`, `assets/`, `model/`: the built website that GitHub Pages serves. `model/best.onnx` is the
  trained YOLO model (`source/runs/baseline/weights/best.pt`) converted to ONNX for the browser.
- `source/`: the full source code (model training, the web app, and `scripts/export_web_model.py`, which does
  the conversion). See `source/README.md` for how to run, retrain and republish.

AI predictions are suggestions for human review, not validated malaria diagnoses.
