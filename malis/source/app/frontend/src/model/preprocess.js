// Turn a photo into the model's input tensor, the same way Ultralytics does for `model.predict`
// (so the browser gives the same boxes as the Python server). Pure functions, no DOM.
//
// Ultralytics' LetterBox (auto=True, as used for predictions):
//   1. scale the photo so it fits inside imgsz x imgsz, keeping its aspect ratio;
//   2. pad each side only up to the next multiple of the stride (32), split evenly, with grey 114;
//   3. RGB values / 255, laid out as [1, 3, height, width].

const PAD_VALUE = 114;

/** Sizes and padding for a w x h photo. */
export function letterboxGeometry(width, height, imgsz, stride) {
  const scale = Math.min(imgsz / height, imgsz / width);
  const newW = Math.round(width * scale);
  const newH = Math.round(height * scale);
  const dw = ((imgsz - newW) % stride) / 2;
  const dh = ((imgsz - newH) % stride) / 2;
  const left = Math.max(0, Math.round(dw - 0.1)); // max(0, …) turns Math.round(-0.1) = -0 into 0
  const top = Math.max(0, Math.round(dh - 0.1));
  const inW = left + newW + Math.round(dw + 0.1);
  const inH = top + newH + Math.round(dh + 0.1);
  return { scale, newW, newH, left, top, inW, inH };
}

// OpenCV's 8-bit INTER_LINEAR resize works in fixed point: weights are scaled to 11-bit integers.
const COEF_BITS = 11;
const COEF_SCALE = 1 << COEF_BITS;
const f32 = Math.fround;

/** Round half to even, like OpenCV's cvRound. */
function roundEven(v) {
  const r = Math.round(v);
  return Math.abs(v % 1) === 0.5 && r % 2 !== 0 ? r - 1 : r;
}

/**
 * For each output pixel along one axis: the two source pixels and their integer weights
 * (summing to COEF_SCALE), computed in 32-bit floats exactly as OpenCV does (pixel centres aligned,
 * edges clamped).
 */
function linearTaps(srcSize, dstSize) {
  const ratio = 1 / (dstSize / srcSize);
  const i0 = new Int32Array(dstSize);
  const i1 = new Int32Array(dstSize);
  const w0 = new Int32Array(dstSize);
  const w1 = new Int32Array(dstSize);
  for (let d = 0; d < dstSize; d++) {
    const s = f32((d + 0.5) * ratio - 0.5);
    let base = Math.floor(s);
    let frac = f32(s - base);
    if (base < 0) {
      base = 0;
      frac = 0;
    }
    if (base >= srcSize - 1) {
      base = srcSize - 1;
      frac = 0;
    }
    i0[d] = base;
    i1[d] = Math.min(base + 1, srcSize - 1);
    w0[d] = roundEven(f32(f32(1 - frac) * COEF_SCALE));
    w1[d] = COEF_SCALE - w0[d];
  }
  return { i0, i1, w0, w1 };
}

/**
 * RGBA pixels of a width x height photo -> { tensor (Float32Array, CHW), ...letterboxGeometry }.
 * The resize matches OpenCV's 8-bit INTER_LINEAR (what Ultralytics uses) value for value.
 */
export function letterbox(rgba, width, height, imgsz, stride) {
  const g = letterboxGeometry(width, height, imgsz, stride);
  const plane = g.inW * g.inH;
  const tensor = new Float32Array(3 * plane).fill(PAD_VALUE / 255);
  const xs = linearTaps(width, g.newW);
  const ys = linearTaps(height, g.newH);

  for (let y = 0; y < g.newH; y++) {
    const row0 = ys.i0[y] * width;
    const row1 = ys.i1[y] * width;
    const b0 = ys.w0[y];
    const b1 = ys.w1[y];
    const out = (g.top + y) * g.inW + g.left;
    for (let x = 0; x < g.newW; x++) {
      const a0 = xs.w0[x];
      const a1 = xs.w1[x];
      const p00 = (row0 + xs.i0[x]) * 4;
      const p01 = (row0 + xs.i1[x]) * 4;
      const p10 = (row1 + xs.i0[x]) * 4;
      const p11 = (row1 + xs.i1[x]) * 4;
      for (let ch = 0; ch < 3; ch++) {
        // Horizontal pass, then vertical, with OpenCV's integer shifts and rounding.
        const top = rgba[p00 + ch] * a0 + rgba[p01 + ch] * a1;
        const bottom = rgba[p10 + ch] * a0 + rgba[p11 + ch] * a1;
        const value = (((b0 * (top >> 4)) >> 16) + ((b1 * (bottom >> 4)) >> 16) + 2) >> 2;
        tensor[ch * plane + out + x] = value / 255;
      }
    }
  }
  return { tensor, ...g };
}
