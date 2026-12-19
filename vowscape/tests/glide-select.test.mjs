import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { JSDOM } from "jsdom";
import React, { act } from "react";
import { createRoot } from "react-dom/client";

// Styles are exercised by Next.js; the DOM tests exercise the actual component's events.
registerHooks({
  load(url, context, next) {
    if (url.endsWith(".css"))
      return { format: "module", source: "export {};", shortCircuit: true };
    return next(url, context);
  },
});
const { default: GlideSelect } = await import("../components/GlideSelect.jsx");
const { DesignTools } = await import("../components/viewer/design-tools.tsx");
const options = ["All", "Furniture", "Florals", "Décor", "Guests"].map(
  (value) => ({ value, label: value })
);

function fixture(studio = false, items = [], rejectResize = false) {
  const commands = [];
  const dom = new JSDOM(
    '<!doctype html><html><body><div id="root"></div></body></html>',
    { pretendToBeVisual: true, url: "http://localhost/" }
  );
  const saved = new Map();
  for (const [key, value] of Object.entries({
    React,
    window: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Element: dom.window.Element,
    getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
    IS_REACT_ACT_ENVIRONMENT: true,
  })) {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value,
    });
  }
  const host = document.getElementById("root");
  const root = createRoot(host);
  let selected = "All";
  function Harness() {
    const [value, setValue] = React.useState("All");
    const [snapshot, setSnapshot] = React.useState({
      items,
      selectedId: items[0]?.id ?? null,
    });
    if (studio)
      return React.createElement(DesignTools, {
        snapshot,
        ready: true,
        supported: true,
        busy: false,
        notice: null,
        transformMode: "translate",
        open: true,
        aids: {
          grid: true,
          positionSnap: true,
          rotationSnap: true,
          guides: true,
        },
        onCommand: (command) => {
          commands.push(command);
          if (command.type === "resize" && !rejectResize)
            setSnapshot((previous) => ({
              ...previous,
              items: previous.items.map((item) =>
                item.id === previous.selectedId
                  ? { ...item, scale: command.scale }
                  : item
              ),
            }));
        },
        onImportError: (message) => {
          throw new Error(message);
        },
        onToggle: () => {},
      });
    return React.createElement(GlideSelect, {
      options,
      value,
      defaultValue: "All",
      onChange: (next) => {
        selected = next;
        setValue(next);
      },
      ariaLabel: "Object category",
    });
  }
  return {
    host,
    commands,
    dom,
    selected: () => selected,
    async render() {
      await act(async () => root.render(React.createElement(Harness)));
    },
    async event(node, type, init = {}) {
      await act(async () =>
        node.dispatchEvent(
          new dom.window.MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            button: 0,
            ...init,
          })
        )
      );
    },
    async key(node, key) {
      await act(async () =>
        node.dispatchEvent(
          new dom.window.KeyboardEvent("keydown", {
            bubbles: true,
            cancelable: true,
            key,
          })
        )
      );
    },
    async dispose() {
      await act(async () => root.unmount());
      dom.window.close();
      for (const [key, descriptor] of saved) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
    },
  };
}

test("pointer activation followed by a compatibility click opens the category menu once", async () => {
  const f = fixture();
  try {
    await f.render();
    const trigger = f.host.querySelector('[role="combobox"]');
    await f.event(trigger, "pointerdown");
    await f.event(trigger, "click", { detail: 0 });
    assert.equal(trigger.getAttribute("aria-expanded"), "true");
    assert.equal(document.querySelectorAll('[role="option"]').length, 5);
  } finally {
    await f.dispose();
  }
});

test("ordinary clicks open the menu and choose a controlled category", async () => {
  const f = fixture();
  try {
    await f.render();
    const trigger = f.host.querySelector('[role="combobox"]');
    await f.event(trigger, "click", { detail: 1 });
    assert.equal(trigger.getAttribute("aria-expanded"), "true");
    const row = [...document.querySelectorAll('[role="option"]')].find((node) =>
      node.textContent.includes("Florals")
    );
    await f.event(row, "click", { detail: 1 });
    assert.equal(f.selected(), "Florals");
    assert.equal(trigger.textContent.includes("Florals"), true);
    assert.equal(trigger.getAttribute("aria-expanded"), "false");
  } finally {
    await f.dispose();
  }
});

test("keyboard selection updates the category and Escape closes only the dropdown", async () => {
  const f = fixture();
  try {
    await f.render();
    const trigger = f.host.querySelector('[role="combobox"]');
    await f.key(trigger, "ArrowDown");
    await f.key(trigger, "ArrowDown");
    await f.key(trigger, "Enter");
    assert.equal(f.selected(), "Furniture");
    let escaped = false;
    f.dom.window.document.body.addEventListener("keydown", (e) => {
      if (e.key === "Escape") escaped = true;
    });
    await f.key(trigger, "ArrowDown");
    await f.key(trigger, "Escape");
    assert.equal(escaped, false);
    assert.equal(trigger.getAttribute("aria-expanded"), "false");
  } finally {
    await f.dispose();
  }
});

test("the Objects tab filters its actual cards for every GlideSelect category", async () => {
  const f = fixture(true);
  try {
    await f.render();
    assert.equal(f.host.querySelectorAll(".design-object-card").length, 11);
    const trigger = f.host.querySelector('[role="combobox"]');
    for (const [category, expected] of [
      ["Furniture", 2],
      ["Florals", 4],
      ["Décor", 3],
      ["Guests", 2],
      ["All", 11],
    ]) {
      await f.event(trigger, "click", { detail: 1 });
      const row = [...document.querySelectorAll('[role="option"]')].find(
        (node) =>
          node.querySelector(".glide-select__name").textContent === category
      );
      assert.ok(row);
      await f.event(row, "click", { detail: 1 });
      assert.equal(
        f.host.querySelectorAll(".design-object-card").length,
        expected,
        category
      );
      assert.equal(
        f.host.querySelector(".design-category-select .design-count")
          .textContent,
        `${expected} ${expected === 1 ? "object" : "objects"}`
      );
      assert.equal(trigger.getAttribute("aria-expanded"), "false");
    }
  } finally {
    await f.dispose();
  }
});

test("the portal escapes the panel, dismisses on catalogue scroll and unmounts on tab change", async () => {
  const f = fixture(true);
  try {
    await f.render();
    const trigger = f.host.querySelector('[role="combobox"]');
    await f.event(trigger, "click");
    const menu = document.querySelector(".glide-select__menu");
    assert.equal(menu.parentElement, document.body);
    assert.equal(f.host.contains(menu), false);
    await f.event(menu, "scroll");
    assert.equal(trigger.getAttribute("aria-expanded"), "true");
    await f.event(f.host.querySelector(".design-panel-scroll"), "scroll");
    assert.equal(document.querySelector('[role="listbox"]'), null);
    await f.event(trigger, "click");
    await f.event(
      [...f.host.querySelectorAll('[role="tab"]')].find(
        (node) => node.textContent === "Edit"
      ),
      "click"
    );
    assert.equal(document.querySelector('[role="listbox"]'), null);
  } finally {
    await f.dispose();
  }
});

// JSDOM does not paint stacking contexts: keep this relationship explicit.
test("the body portal stacks above the immersive editor", () => {
  const menuCss = readFileSync(
    new URL("../components/GlideSelect.css", import.meta.url),
    "utf8"
  );
  const appCss = readFileSync(
    new URL("../app/globals.css", import.meta.url),
    "utf8"
  );
  const menuLayer = Number(
    menuCss.match(/\.glide-select__menu--portal\s*\{[^}]*z-index:\s*(\d+)/)[1]
  );
  const editorLayer = Number(
    appCss.match(
      /\.editor-page:has\(\.immersive-workspace\)\s*\{[^}]*z-index:\s*(\d+)/
    )[1]
  );
  assert.ok(
    menuLayer > editorLayer,
    "the category menu must paint above the editor"
  );
});

test("GLB size panel displays percentage, slider limits and a working reset without extra transform modes", async () => {
  const f = fixture(true, [
    {
      id: "mirror",
      kind: "mirror",
      x: 0,
      z: 0,
      yaw: 0,
      dancing: false,
      scale: 1.37,
    },
  ]);
  try {
    await f.render();
    const slider = f.host.querySelector('input[aria-label="Object size"]');
    const percentage = f.host.querySelector('input[aria-label="Size (%)"]');
    assert.equal(slider.value, "137");
    assert.equal(slider.min, "10");
    assert.equal(slider.max, "300");
    assert.equal(percentage.value, "137");
    await act(async () => {
      Object.getOwnPropertyDescriptor(
        f.dom.window.HTMLInputElement.prototype,
        "value"
      ).set.call(slider, "300");
      slider.dispatchEvent(new f.dom.window.Event("input", { bubbles: true }));
      slider.dispatchEvent(new f.dom.window.Event("change", { bubbles: true }));
    });
    assert.equal(slider.value, "300");
    assert.deepEqual(f.commands.at(-1), { type: "resize-preview", scale: 3 });
    await f.event(slider, "pointerup");
    assert.deepEqual(f.commands.at(-1), { type: "resize", scale: 3 });
    assert.equal(percentage.value, "300");
    const reset = [...f.host.querySelectorAll("button")].find((node) =>
      node.textContent.includes("Reset to 100%")
    );
    await f.event(reset, "click");
    assert.deepEqual(f.commands.at(-1), { type: "resize", scale: 1 });
    assert.equal(slider.value, "100");
    assert.equal(percentage.value, "100");
    assert.equal(
      f.host.querySelectorAll(".design-transform-toggle button").length,
      2
    );
  } finally {
    await f.dispose();
  }
});

test("a blocked resize can preview the slider endpoint then restores the committed percentage", async () => {
  const f = fixture(
    true,
    [
      {
        id: "couch",
        kind: "white-couch",
        x: 0,
        z: 0,
        yaw: 0,
        dancing: false,
        scale: 1.88,
      },
    ],
    true
  );
  try {
    await f.render();
    const slider = f.host.querySelector('input[aria-label="Object size"]');
    await act(async () => {
      Object.getOwnPropertyDescriptor(
        f.dom.window.HTMLInputElement.prototype,
        "value"
      ).set.call(slider, "300");
      slider.dispatchEvent(new f.dom.window.Event("input", { bubbles: true }));
    });
    assert.equal(slider.value, "300");
    assert.deepEqual(f.commands.at(-1), { type: "resize-preview", scale: 3 });
    await f.event(slider, "pointerup");
    assert.deepEqual(f.commands.at(-1), { type: "resize", scale: 3 });
    assert.equal(slider.value, "188");
    assert.equal(
      f.host.querySelector('input[aria-label="Size (%)"]').value,
      "188"
    );
  } finally {
    await f.dispose();
  }
});

test("non-GLB objects expose the same size slider, percentage field and reset", async () => {
  for (const kind of ["dinner", "flowers", "arch", "guest"]) {
    const f = fixture(true, [
      {
        id: `size-${kind}`,
        kind,
        x: 0,
        z: 0,
        yaw: 0,
        dancing: false,
        scale: 0.75,
      },
    ]);
    try {
      await f.render();
      const slider = f.host.querySelector('input[aria-label="Object size"]');
      assert.equal(slider.min, "10");
      assert.equal(slider.max, "300");
      assert.equal(slider.value, "75");
      assert.equal(
        f.host.querySelector('input[aria-label="Size (%)"]').value,
        "75"
      );
      const reset = [...f.host.querySelectorAll("button")].find((node) =>
        node.textContent.includes("Reset to 100%")
      );
      await f.event(reset, "click");
      assert.deepEqual(f.commands.at(-1), { type: "resize", scale: 1 });
      assert.equal(slider.value, "100");
    } finally {
      await f.dispose();
    }
  }
});

test("new characters offer an explicit Start dancing button", async () => {
  for (const character of ["male", "female"]) {
    const f = fixture(true, [
      {
        id: `still-${character}`,
        kind: "guest",
        x: 0,
        z: 0,
        yaw: 0,
        dancing: false,
        guest: { character, motion: "dance" },
      },
    ]);
    try {
      await f.render();
      const start = [...f.host.querySelectorAll("button")].find(
        (node) => node.textContent === "Start dancing"
      );
      assert.ok(start);
      assert.equal(start.getAttribute("aria-pressed"), "false");
      await f.event(start, "click");
      assert.deepEqual(f.commands.at(-1), { type: "dance" });
    } finally {
      await f.dispose();
    }
  }
});

test("catalogue shows actual model thumbnails and a drawing fallback when an image fails", async () => {
  const f = fixture(true);
  try {
    await f.render();
    const images = [
      ...f.host.querySelectorAll(
        ".design-object-card img.object-preview-image"
      ),
    ];
    assert.equal(images.length, 11);
    assert.equal(
      new Set(images.map((image) => image.getAttribute("src"))).size,
      11
    );
    assert.ok(
      images.some(
        (image) => new URL(image.src).pathname === "/previews/guest-male.webp"
      ),
      images.map((image) => image.getAttribute("src")).join(", ")
    );
    assert.ok(
      images.some(
        (image) => new URL(image.src).pathname === "/previews/guest-female.webp"
      )
    );
    assert.ok(
      images.every(
        (image) =>
          image.getAttribute("loading") === "lazy" &&
          image.getAttribute("alt") === ""
      )
    );
    const card = images[0].closest(".design-object-card");
    await act(async () =>
      images[0].dispatchEvent(new f.dom.window.Event("error"))
    );
    assert.equal(card.querySelector("img"), null);
    assert.ok(card.querySelector("svg.object-preview"));
  } finally {
    await f.dispose();
  }
});
