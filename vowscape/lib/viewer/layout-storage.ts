import type { LayoutDocument } from "./design-schema";
export async function database(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined")
    throw new Error(
      "Browser storage is unavailable. Check your browser settings."
    );
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("vowscape-layouts", 2);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("layouts"))
        request.result.createObjectStore("layouts");
      if (!request.result.objectStoreNames.contains("venues"))
        request.result.createObjectStore("venues");
      if (!request.result.objectStoreNames.contains("venue-assets"))
        request.result.createObjectStore("venue-assets");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(new Error("Could not open browser storage."));
    request.onblocked = () =>
      reject(new Error("Layout storage is blocked by another tab."));
  });
}
export async function saveLayout(document: LayoutDocument) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("layouts", "readwrite");
      tx.objectStore("layouts").put(document, document.venueId);
      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(
          new Error(
            "Could not save the layout. Browser storage may be full or restricted."
          )
        );
      tx.onabort = () =>
        reject(new Error("Saving was cancelled. Export JSON to keep a copy."));
    });
  } finally {
    db.close();
  }
}
export async function loadLayout(venueId: string): Promise<unknown> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("layouts", "readonly");
      let value: unknown;
      const request = tx.objectStore("layouts").get(venueId);
      request.onsuccess = () => {
        value = request.result;
      };
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(new Error("Could not read the saved layout."));
      tx.onabort = () => reject(new Error("Reading the layout was cancelled."));
    });
  } finally {
    db.close();
  }
}
