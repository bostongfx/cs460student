import test from "node:test";
import assert from "node:assert/strict";
import { nextCarouselIndex } from "../lib/carousel-navigation.ts";

test("arrows move to distinct destinations when multiple visible end cards share a position", () => {
  assert.equal(nextCarouselIndex([0, 340, 340, 340], 0, 1), 1);
  assert.equal(nextCarouselIndex([0, 340, 340, 340], 340, -1), 0);
  assert.equal(nextCarouselIndex([0, 340, 340, 340], 340, 1), undefined);
});
test("rows that fully fit have no navigation destination", () => {
  assert.equal(nextCarouselIndex([0, 0, 0], 0, 1), undefined);
  assert.equal(nextCarouselIndex([0, 0, 0], 0, -1), undefined);
});
test("single-card views support both directions, intermediate swipes, and edge rounding", () => {
  const positions = [0, 310, 620, 930];
  assert.equal(nextCarouselIndex(positions, 310, 1), 2);
  assert.equal(nextCarouselIndex(positions, 310, -1), 0);
  assert.equal(nextCarouselIndex(positions, 450, 1), 2);
  assert.equal(nextCarouselIndex(positions, 450, -1), 1);
  assert.equal(nextCarouselIndex(positions, 929.8, 1), undefined);
  assert.equal(nextCarouselIndex(positions, 0.2, -1), undefined);
});
