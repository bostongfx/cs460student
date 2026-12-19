import { fetchCaptureBytes } from "./fetch-capture";
import { Group, type WebGLRenderer } from "three";
import type { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";
import type { CaptureConfig } from "./capture-config";
import { getImportedCapture } from "./imported-venues";
import { assetPath } from "@/lib/asset-path";

export function createCaptureLayer(renderer: WebGLRenderer) {
  const root = new Group();
  root.name = "venue-capture";
  let spark: SparkRenderer | undefined;
  let splat: SplatMesh | undefined;
  const abort = new AbortController();
  let disposed = false;
  let initialized = false;
  let transferFinished = false;
  let loading = false;
  return {
    root,
    async load(
      asset: CaptureConfig,
      onProgress: (message: string) => void,
      localFile?: Blob
    ) {
      if (disposed || loading) throw new Error("Capture layer unavailable.");
      if (
        !localFile &&
        !asset.localId &&
        (!/^\/captures\/[\w/.-]+\.(ply|spz|splat|ksplat|sog)$/i.test(
          asset.assetPath
        ) ||
          asset.assetPath.includes(".."))
      )
        throw new Error(
          "Expected a local capture asset, not a source webpage."
        );
      if (
        !asset.creator.trim() ||
        !asset.license.trim() ||
        !asset.permissionRecord.trim()
      )
        throw new Error("Missing capture reuse permission.");
      loading = true;
      const { SparkRenderer, SplatMesh } = await import("@sparkjsdev/spark");
      if (disposed) return;
      const fileBytes = localFile
        ? new Uint8Array(await localFile.arrayBuffer())
        : asset.localId
          ? new Uint8Array(
              await (await getImportedCapture(asset.localId)).arrayBuffer()
            )
          : await fetchCaptureBytes(assetPath(asset.assetPath), abort.signal, onProgress);
      transferFinished = true;
      if (disposed) return;
      onProgress("Decoding capture and preparing the renderer…");
      spark = new SparkRenderer({ renderer });
      root.add(spark);
      splat = new SplatMesh({ fileBytes, fileName: asset.assetPath });
      root.add(splat);
      splat.rotation.set(...asset.rotation);
      root.add(splat);
      try {
        await splat.initialized;
        initialized = true;
        if (!splat.numSplats)
          throw new Error("The capture contains no readable splats.");
      } catch (error) {
        splat.dispose();
        splat = undefined;
        throw error;
      } finally {
        if (disposed) splat?.dispose();
      }
    },
    async waitForRender(timeoutMs = 30_000) {
      const started = performance.now();
      // Loading bytes and initializing the mesh precede Spark's async depth sort.
      while (
        !disposed &&
        (!spark?.activeSplats ||
          !spark.lastSortTime ||
          spark.sorting ||
          spark.sortDirty)
      ) {
        if (performance.now() - started > timeoutMs)
          throw new Error(
            "The capture did not finish preparing its rendered view."
          );
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      if (disposed) throw new Error("Capture layer unavailable.");
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (!transferFinished) abort.abort();
      if (initialized) splat?.dispose();
      spark?.dispose();
      root.clear();
    },
  };
}
