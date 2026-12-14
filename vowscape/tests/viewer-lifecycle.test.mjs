import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { registerHooks } from "node:module";
import { JSDOM } from "jsdom";
import React, { act } from "react";
import { createRoot } from "react-dom/client";

const mocks = mkdtempSync(`${tmpdir()}/vowscape-viewer-test-`);
writeFileSync(
  `${mocks}/scene.cjs`,
  "exports.createVenueScene = (...args) => globalThis.viewerTestFactory(...args);"
);
writeFileSync(
  `${mocks}/storage.cjs`,
  "exports.loadLayout = async () => { globalThis.viewerTestLoads++; return globalThis.viewerTestSaved; }; exports.saveLayout = async () => {};"
);
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (/\/lib\/viewer\/scene(?:\.ts)?$/.test(specifier))
      return {
        url: pathToFileURL(`${mocks}/scene.cjs`).href,
        shortCircuit: true,
      };
    if (/\/lib\/viewer\/layout-storage(?:\.ts)?$/.test(specifier))
      return {
        url: pathToFileURL(`${mocks}/storage.cjs`).href,
        shortCircuit: true,
      };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith(".css"))
      return { format: "module", source: "export {};", shortCircuit: true };
    return next(url, context);
  },
});
const { default: VenueViewer } =
  await import("../components/viewer/venue-viewer.tsx");

test("scene rebuilds preserve unsaved object sizes and selection rather than replacing them with storage", async () => {
  const dom = new JSDOM('<!doctype html><div id="root"></div>', {
    pretendToBeVisual: true,
    url: "http://localhost/",
  });
  const saved = new Map();
  const instances = [];
  const initial = {
    version: 1,
    venueId: "test",
    items: [
      { id: "flowers", kind: "flowers", x: 0, z: 0, yaw: 0, dancing: false },
    ],
  };
  const factory = (_host, onStatus, _capture, options) => {
    let document =
        _capture?.initialLayout === "empty"
          ? { ...initial, items: [] }
          : structuredClone(initial),
      selectedId = null;
    const emit = () => options.onChange({ items: document.items, selectedId });
    const instance = {
      disposed: false,
      design: {
        export: () => structuredClone(document),
        selected: () => document.items.find((item) => item.id === selectedId),
        replace: (value) => {
          document = structuredClone(value);
          emit();
          return { ok: true };
        },
        select: (id) => {
          selectedId = id;
          emit();
        },
        setTransformMode() {},
        setAids() {},
      },
      setCameraMode() {},
      setMoveSpeed() {},
      dispose() {
        this.disposed = true;
      },
    };
    emit();
    onStatus({ kind: "ready" });
    instances.push(instance);
    return instance;
  };
  for (const [key, value] of Object.entries({
    React,
    window: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Element: dom.window.Element,
    getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
    ResizeObserver: class {
      observe() {}
      disconnect() {}
    },
    IS_REACT_ACT_ENVIRONMENT: true,
    viewerTestFactory: factory,
    viewerTestLoads: 0,
    viewerTestSaved: undefined,
  })) {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value,
    });
  }
  const root = createRoot(document.getElementById("root"));
  try {
    await act(async () =>
      root.render(
        React.createElement(VenueViewer, {
          venueId: "test",
          venueName: "Test venue",
          capture: null,
        })
      )
    );
    const resized = structuredClone(initial);
    resized.items[0].scale = 1.75;
    await act(async () => {
      instances[0].design.replace(resized);
      instances[0].design.select("flowers");
    });
    await act(async () =>
      root.render(
        React.createElement(VenueViewer, {
          venueId: "test",
          venueName: "Test venue",
          capture: { permissionRecord: "#" },
        })
      )
    );
    assert.equal(instances.length, 2);
    assert.equal(instances[0].disposed, true);
    assert.deepEqual(instances[1].design.export(), resized);
    assert.equal(instances[1].design.selected().id, "flowers");
    assert.equal(globalThis.viewerTestLoads, 1);
    const starter = {
      ...initial,
      items: [
        {
          id: "dinner-default",
          kind: "dinner",
          x: 0,
          z: 0,
          yaw: 0,
          dancing: true,
        },
      ],
    };
    const emptyCapture = {
      permissionRecord: "#",
      initialLayout: "empty",
      dinner: { center: [0, 0] },
    };
    await act(async () => instances[1].design.replace(starter));
    await act(async () =>
      root.render(
        React.createElement(VenueViewer, {
          venueId: "test",
          venueName: "Test venue",
          capture: emptyCapture,
        })
      )
    );
    assert.deepEqual(instances[2].design.export().items, []);
    assert.equal(globalThis.viewerTestLoads, 2);
    // A starter table that the user explicitly saved must still be restored.
    globalThis.viewerTestSaved = starter;
    await act(async () => instances[2].design.replace(starter));
    await act(async () =>
      root.render(
        React.createElement(VenueViewer, {
          venueId: "test",
          venueName: "Test venue",
          capture: { ...emptyCapture },
        })
      )
    );
    assert.deepEqual(instances[3].design.export(), starter);
    assert.equal(globalThis.viewerTestLoads, 3);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    hooks.deregister();
    rmSync(mocks, { recursive: true });
    for (const [key, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
