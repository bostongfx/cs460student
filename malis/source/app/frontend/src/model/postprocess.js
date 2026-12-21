// Turn the model's raw output into boxes on the photo, following Ultralytics' non_max_suppression
// and scale_boxes, so the browser gives the same boxes as the Python server. Pure functions, no DOM.
//
// Output layout ([1, 4 + numClasses, numAnchors], row-major): rows 0–3 are each anchor's box
// centre x, centre y, width, height in input pixels; the remaining rows are per-class scores.

const MAX_NMS = 30000; // Ultralytics keeps at most this many candidates before NMS

const iouOf = (a, b) => {
  const iw = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
  const ih = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
  const inter = iw * ih;
  const union = (a.x2 - a.x1) * (a.y2 - a.y1) + (b.x2 - b.x1) * (b.y2 - b.y1) - inter;
  return union > 0 ? inter / union : 0;
};

/** Each anchor's best class, if its score is above minConf. Boxes in input pixels, as corners. */
export function candidates(output, numAnchors, numClasses, minConf) {
  const found = [];
  for (let a = 0; a < numAnchors; a++) {
    let best = -1;
    let conf = minConf;
    for (let c = 0; c < numClasses; c++) {
      const s = output[(4 + c) * numAnchors + a];
      if (s > conf) {
        conf = s;
        best = c;
      }
    }
    if (best < 0) continue;
    const cx = output[a];
    const cy = output[numAnchors + a];
    const w = output[2 * numAnchors + a];
    const h = output[3 * numAnchors + a];
    found.push({ classId: best, confidence: conf, x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 });
  }
  return found;
}

/**
 * Greedy non-maximum suppression within each class (boxes of different classes never suppress
 * each other): keep the most confident box, drop others overlapping it by more than `iou`, repeat.
 */
export function nms(boxes, iou, maxDet) {
  const sorted = [...boxes].sort((a, b) => b.confidence - a.confidence).slice(0, MAX_NMS);
  const keptByClass = new Map();
  const kept = [];
  for (const box of sorted) {
    const same = keptByClass.get(box.classId) ?? [];
    if (same.some((k) => iouOf(k, box) > iou)) continue;
    same.push(box);
    keptByClass.set(box.classId, same);
    kept.push(box);
    if (kept.length >= maxDet) break;
  }
  return kept;
}

const round = (v, digits) => Math.round(v * 10 ** digits) / 10 ** digits;
const clamp = (v, hi) => Math.max(0, Math.min(hi, v));

/**
 * Move boxes from the padded, scaled input back onto the original width x height photo, in the
 * same shape the server's /api/predict returns: { class_id, confidence, x1, y1, x2, y2 }.
 */
export function toPhotoBoxes(boxes, geometry, width, height) {
  const gain = Math.min(geometry.inH / height, geometry.inW / width);
  const padX = Math.round((geometry.inW - width * gain) / 2 - 0.1);
  const padY = Math.round((geometry.inH - height * gain) / 2 - 0.1);
  return boxes.map((b) => ({
    class_id: b.classId,
    confidence: round(b.confidence, 4),
    x1: round(clamp((b.x1 - padX) / gain, width), 1),
    y1: round(clamp((b.y1 - padY) / gain, height), 1),
    x2: round(clamp((b.x2 - padX) / gain, width), 1),
    y2: round(clamp((b.y2 - padY) / gain, height), 1),
  }));
}
