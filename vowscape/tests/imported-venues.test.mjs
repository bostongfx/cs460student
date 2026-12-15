import test from "node:test";
import assert from "node:assert/strict";
import { IDBFactory } from "fake-indexeddb";
import { readFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import {
  saveImportedVenue,
  listImportedVenues,
  getImportedVenue,
  getImportedCapture,
  deleteImportedVenue,
} from "../lib/viewer/imported-venues.ts";
import { saveLayout, loadLayout } from "../lib/viewer/layout-storage.ts";

globalThis.indexedDB = new IDBFactory();

test("upgrading existing layout storage preserves saved layouts", async () => {
  await new Promise((resolve, reject) => {
    const request = indexedDB.open("vowscape-layouts", 1);
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore("layouts");
      store.put({ version: 1, venueId: "existing", items: [] }, "existing");
    };
    request.onsuccess = () => {
      request.result.close();
      resolve();
    };
    request.onerror = () => reject(request.error);
  });
  assert.equal((await loadLayout("existing")).venueId, "existing");
  assert.deepEqual(await listImportedVenues(), []);
});

test("sample SPZ contains valid synthetic splats", async () => {
  const bytes = await readFile(
    new URL("../public/sample/planner-sample.spz", import.meta.url)
  );
  const header = gunzipSync(bytes);
  assert.equal(header.toString("ascii", 0, 4), "NGSP");
  assert.ok(header.readUInt32LE(8) > 0);
});

test("local venues and capture survive reload and removal deletes only their layout", async () => {
  const capture = new Blob(["capture bytes"]);
  const venue = {
    id: "local-test",
    name: "Garden",
    location: "Test",
    description: "",
    creator: "Creator",
    license: "Project",
    source: "",
    attribution: "",
    preview: new Blob(["image"]),
    capture: {
      localId: "local-test",
      assetPath: "garden.spz",
      creator: "Creator",
      license: "Project",
      permissionRecord: "browser-local",
      rotation: [0, 0, 0],
      cameraPosition: [5, 2, 8],
      cameraTarget: [0, 1, 0],
    },
  };
  await saveImportedVenue(venue, capture);
  await saveLayout({ version: 1, venueId: venue.id, items: [] });
  await saveLayout({ version: 1, venueId: "another-venue", items: [] });
  assert.equal((await listImportedVenues())[0].name, "Garden");
  assert.equal((await getImportedVenue(venue.id)).id, venue.id);
  assert.equal(
    await (await getImportedCapture(venue.id)).text(),
    "capture bytes"
  );
  await deleteImportedVenue(venue.id);
  assert.equal(await getImportedVenue(venue.id), undefined);
  await assert.rejects(getImportedCapture(venue.id), /missing/);
  assert.equal(await loadLayout(venue.id), undefined);
  assert.equal((await loadLayout("another-venue")).venueId, "another-venue");
});
