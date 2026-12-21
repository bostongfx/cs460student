"""Export the trained model for the browser version of MALIS (GitHub Pages, no server).

Writes, into app/frontend/public/model/:
    best.onnx    the YOLO model in ONNX format, with a dynamic input size so the browser can
                 pad photos exactly as Ultralytics does (to a multiple of 32, not to a square)
    model.json   class names, colours, default cutoffs and prediction settings, taken from
                 app/backend/main.py so the browser and the server use the same values

Run from the project folder after training (or whenever the model changes):
    python scripts/export_web_model.py
"""

import json
import shutil
import sys
from pathlib import Path

from ultralytics import YOLO

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from app.backend.main import COLORS, DEFAULT_CUTOFFS, IMGSZ, MAX_DET, MIN_CONF, MODEL_PATH, NMS_IOU  # noqa: E402

OUT = ROOT / "app/frontend/public/model"


def main() -> None:
    model = YOLO(str(MODEL_PATH))
    onnx_path = Path(model.export(format="onnx", imgsz=IMGSZ, dynamic=True, simplify=True))
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.move(onnx_path, OUT / "best.onnx")

    meta = {
        "imgsz": IMGSZ,
        "stride": int(max(model.stride)) if hasattr(model, "stride") else 32,
        "min_conf": MIN_CONF,
        "iou": NMS_IOU,
        "max_det": MAX_DET,
        "classes": [
            {
                "id": int(i),
                "name": name,
                "color": COLORS.get(int(i), "#999999"),
                "default_cutoff": DEFAULT_CUTOFFS.get(int(i), 0.25),
            }
            for i, name in sorted(model.names.items())
        ],
    }
    (OUT / "model.json").write_text(json.dumps(meta, indent=2) + "\n")
    size_mb = (OUT / "best.onnx").stat().st_size / 1e6
    print(f"Wrote {OUT / 'best.onnx'} ({size_mb:.1f} MB) and model.json")


if __name__ == "__main__":
    main()
