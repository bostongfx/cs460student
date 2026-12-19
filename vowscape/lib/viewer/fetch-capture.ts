// Own the cancellable transfer; pass completed bytes, not an abortable stream, to Spark.
// This prevents a late abort from rejecting an internal decoder stream promise.
export async function fetchCaptureBytes(
  url: string,
  signal: AbortSignal,
  onProgress: (message: string) => void,
  fetcher: typeof fetch = fetch
) {
  const response = await fetcher(url, { signal });
  if (
    !response.ok ||
    !response.body ||
    response.headers.get("content-type")?.includes("text/html")
  )
    throw new Error(
      `Capture file unavailable (${response.status}). Restore the venue’s local capture asset described in README.`
    );
  // Fetch exposes decoded bytes, while Content-Length describes the encoded
  // HTTP representation when a server applies content encoding.
  const encoding = response.headers.get("content-encoding");
  const length =
    encoding && encoding.toLowerCase() !== "identity"
      ? 0
      : Number(response.headers.get("content-length")) || 0;
  const fixed = length > 0 ? new Uint8Array(length) : null;
  const chunks: Uint8Array[] = [];
  const reader = response.body.getReader();
  let loaded = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      signal.throwIfAborted();
      if (fixed) {
        if (loaded + value.length > fixed.length)
          throw new Error("Capture transfer exceeded its declared size.");
        fixed.set(value, loaded);
      } else chunks.push(value);
      loaded += value.length;
      onProgress(
        length
          ? `Loading capture: ${Math.round((loaded / length) * 100)}%`
          : `Loading capture: ${(loaded / 1_000_000).toFixed(1)} MB`
      );
    }
    signal.throwIfAborted();
    if (length && loaded !== length)
      throw new Error("The capture download was incomplete. Retry the viewer.");
  } finally {
    // fetch abort rejects the pending read above, whose promise is always awaited.
    reader.releaseLock();
  }
  if (fixed) return fixed;
  const bytes = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return bytes;
}
