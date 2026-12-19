import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { DESIGN_KINDS } from "../lib/viewer/design-schema.ts";
import { objectPreviewPath } from "../lib/viewer/object-previews.ts";
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");

test("all catalogue variants have small, transparent, uncropped renders", async () => {
  const paths = DESIGN_KINDS.flatMap((kind) =>
    kind === "guest"
      ? [objectPreviewPath(kind), objectPreviewPath(kind, true)]
      : [objectPreviewPath(kind)]
  );
  assert.equal(new Set(paths).size, 11);
  for (const path of paths) {
    const bytes = await readFile(new URL(`../public${path}`, import.meta.url));
    assert.ok(bytes.length < 100_000, `${path} should stay lightweight`);
    const metadata = await sharp(bytes).metadata();
    assert.equal(metadata.format, "webp");
    assert.equal(metadata.width, 640);
    assert.equal(metadata.height, 416);
    assert.equal(metadata.hasAlpha, true);
    const { data, info } = await sharp(bytes)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    let minX = info.width,
      minY = info.height,
      maxX = -1,
      maxY = -1,
      pixels = 0;
    for (let y = 0; y < info.height; y++)
      for (let x = 0; x < info.width; x++) {
        if (data[(y * info.width + x) * info.channels + 3] > 16) {
          pixels++;
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    assert.ok(pixels > 1000, `${path} must contain an actual render`);
    assert.ok(
      minX >= 10 &&
        minY >= 10 &&
        maxX < info.width - 10 &&
        maxY < info.height - 10,
      `${path} should not be cropped`
    );
  }
});
