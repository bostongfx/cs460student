import { database } from "./layout-storage";
import type { CaptureConfig } from "./capture-config";

export type ImportedVenue = {
  id: string;
  name: string;
  location: string;
  description: string;
  creator: string;
  license: string;
  source: string;
  attribution: string;
  preview: Blob;
  capture: CaptureConfig;
};

function completed(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = tx.onerror = () =>
      reject(
        new Error(
          "Could not save changes. Browser storage may be full or unavailable."
        )
      );
  });
}

export async function saveImportedVenue(venue: ImportedVenue, file: Blob) {
  const db = await database();
  try {
    const tx = db.transaction(["venues", "venue-assets"], "readwrite");
    tx.objectStore("venues").add(venue, venue.id);
    tx.objectStore("venue-assets").add(file, venue.id);
    await completed(tx);
  } finally {
    db.close();
  }
}

export async function listImportedVenues(): Promise<ImportedVenue[]> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("venues", "readonly");
      const request = tx.objectStore("venues").getAll();
      request.onsuccess = () => resolve(request.result as ImportedVenue[]);
      request.onerror = () =>
        reject(new Error("Could not read imported venues."));
    });
  } finally {
    db.close();
  }
}

export async function getImportedVenue(
  id: string
): Promise<ImportedVenue | undefined> {
  const venues = await listImportedVenues();
  return venues.find((venue) => venue.id === id);
}

export async function getImportedCapture(id: string): Promise<Blob> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("venue-assets", "readonly");
      const request = tx.objectStore("venue-assets").get(id);
      request.onsuccess = () =>
        request.result instanceof Blob
          ? resolve(request.result)
          : reject(
              new Error(
                "This imported capture is missing from browser storage."
              )
            );
      request.onerror = () =>
        reject(new Error("Could not read the imported capture."));
    });
  } finally {
    db.close();
  }
}

export async function deleteImportedVenue(id: string) {
  const db = await database();
  try {
    const tx = db.transaction(
      ["venues", "venue-assets", "layouts"],
      "readwrite"
    );
    for (const store of ["venues", "venue-assets", "layouts"])
      tx.objectStore(store).delete(id);
    await completed(tx);
  } finally {
    db.close();
  }
}
