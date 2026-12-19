import test from "node:test";
import assert from "node:assert/strict";
import { constrainNavbar } from "../lib/navbar-position.ts";

test("navbar stays inside viewport edges without changing valid positions", () => {
  assert.deepEqual(constrainNavbar(100, 200, 800, 80, 1200, 900), {
    x: 100,
    y: 200,
  });
  assert.deepEqual(constrainNavbar(-50, -30, 800, 80, 1200, 900), {
    x: 12,
    y: 12,
  });
  assert.deepEqual(constrainNavbar(2000, 2000, 800, 80, 1200, 900), {
    x: 388,
    y: 808,
  });
});
test("resizing to a narrow or short viewport keeps the drag handle reachable", () => {
  assert.deepEqual(constrainNavbar(400, 500, 336, 120, 360, 640), {
    x: 12,
    y: 500,
  });
  assert.deepEqual(constrainNavbar(400, 500, 336, 120, 360, 100), {
    x: 12,
    y: 12,
  });
});

test("opening Design reserves desktop panel space and releasing it restores full bounds", async () => {
  const { navbarViewport } = await import("../lib/navbar-position.ts");
  const available = navbarViewport(1440, 900, true);
  const position = constrainNavbar(
    1300,
    700,
    700,
    90,
    available.width,
    available.height
  );
  assert.ok(position.x + 700 <= 1440 - 408 - 12);
  assert.equal(position.y, 700);
  assert.deepEqual(navbarViewport(1440, 900, false), {
    width: 1440,
    height: 900,
  });
});

test("mobile dragging stays above the bottom sheet, including the responsive breakpoint", async () => {
  const { navbarViewport } = await import("../lib/navbar-position.ts");
  for (const [width, height] of [
    [390, 844],
    [899, 1000],
  ]) {
    const available = navbarViewport(width, height, true);
    const position = constrainNavbar(
      2000,
      2000,
      width - 24,
      95,
      available.width,
      available.height
    );
    assert.equal(position.x, 12);
    assert.ok(position.y + 95 <= height - Math.min(height * 0.58, 560) - 80);
  }
  assert.deepEqual(navbarViewport(900, 700, true), { width: 492, height: 700 });
});
