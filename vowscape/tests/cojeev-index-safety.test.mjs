import test from "node:test";
import assert from "node:assert/strict";
import { path } from "../lib/cojeev-motion/geometry.ts";
import { mixColor, luminance } from "../lib/cojeev/appearance-tokens.ts";
import { ditherCells } from "../lib/cojeev/reference-gallery-geometry.ts";
import { createFieldPainter } from "../lib/cojeev/reference-field-paint.ts";
import {
  organicOrbitPath,
  organicThumbPath,
} from "../lib/cojeev-motion/progress-geometry.ts";
import { fromShape } from "../lib/cojeev-motion/shapes.ts";
import { sculptureGeometry } from "../lib/cojeev/sculpture-geometry.ts";
import { orientSculptureTriangles } from "../lib/cojeev/sculpture-stage-geometry.ts";
import {
  sampleSculptureSurface,
  createParticleSpring,
  pulseParticleSpring,
  stepParticleSpring,
} from "../lib/cojeev/sculpture-particles.ts";
import {
  sculptureGrid,
  rasterizeSculpture,
  sculpturePrint,
  sculptureCharacters,
} from "../lib/cojeev/sculpture-raster.ts";
import {
  createVelocityField,
  stirVelocityField,
  advanceVelocityField,
} from "../lib/cojeev/sculpture-flow.ts";

test("geometry paths handle empty and malformed points", () => {
  assert.equal(path([]), "");
  assert.equal(path([[1]]), "");
  assert.equal(
    path(
      [
        [1, 2],
        [3, 4],
      ],
      true
    ),
    "M1.00 2.00L3.00 4.00Z"
  );
  assert.match(
    path([
      [0, 0],
      [1, 1],
      [2, 0],
    ]),
    /^M0\.00 0\.00C/
  );
});

test("color and dither calculations retain their expected output", () => {
  assert.equal(mixColor("#000000", "#ffffff", 0.5), "#808080");
  assert.equal(luminance("#ffffff"), 1);
  assert.equal(ditherCells(0).length, 0);
  assert.equal(ditherCells(1).length, 256);
});

test("field painter tolerates empty swarms and missing palette entries", () => {
  const context = new Proxy({}, { get: () => () => {}, set: () => true });
  const painter = createFieldPainter("ghost-cursor", context, 0);
  painter.palette = [];
  assert.doesNotThrow(() => painter.draw(16, true));
});

test("motion paths and sampled shapes produce finite geometry", () => {
  assert.match(organicThumbPath(), /^M.*Z$/);
  assert.match(organicOrbitPath(), /^M.*C/);
  const rim = fromShape("flower-5", 100, 80, 2);
  assert.ok(rim.length >= 48 && rim.per > 0);
  assert.ok(rim.every((point) => point.every(Number.isFinite)));
  assert.throws(() => fromShape("missing", 100, 80, 2), /Unknown shape/);
});

test("sculpture mesh and particles reject invalid indices and remain finite", () => {
  const mesh = sculptureGeometry({ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] });
  assert.deepEqual([...orientSculptureTriangles(mesh)], [0, 1, 2]);
  const points = sampleSculptureSurface(mesh, 300, 1);
  const state = createParticleSpring(points);
  pulseParticleSpring(state);
  stepParticleSpring(state, 1 / 60);
  assert.ok(state.positions.every(Number.isFinite));
  assert.throws(
    () =>
      sculptureGeometry({
        positions: [0, 0, 0, 1, 0, 0, 0, 1, 0],
        triangles: [0, 1, 9],
      }),
    /missing vertex/
  );
});

test("sculpture raster and velocity field remain usable", () => {
  const mesh = sculptureGeometry({ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] });
  const frame = rasterizeSculpture(mesh, sculptureGrid(80, 80));
  assert.ok(frame.coverage.some(Boolean));
  assert.equal(
    sculpturePrint(frame, { kind: "dither", pattern: "diffusion" }).length,
    frame.coverage.length
  );
  assert.equal(sculptureCharacters(frame).length, frame.coverage.length);
  const field = createVelocityField();
  stirVelocityField(field, 0.5, 0.5, 0.5, 0.2);
  advanceVelocityField(field, 1 / 60);
  assert.ok(field.x.every(Number.isFinite));
});
