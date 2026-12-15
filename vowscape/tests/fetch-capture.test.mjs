import test from "node:test";
import assert from "node:assert/strict";
import { fetchCaptureBytes } from "../lib/viewer/fetch-capture.ts";

test("capture transfer assembles bytes and reports progress", async () => {
  const progress = [];
  const bytes = await fetchCaptureBytes(
    "/captures/test.spz",
    new AbortController().signal,
    (message) => progress.push(message),
    async () =>
      new Response(new Uint8Array([1, 2, 3]), {
        headers: {
          "content-length": "3",
          "content-type": "application/octet-stream",
        },
      })
  );
  assert.deepEqual([...bytes], [1, 2, 3]);
  assert.ok(progress.at(-1).includes("100%"));
});
test("encoded HTTP responses use the decoded body rather than encoded length", async () => {
  const progress = [];
  const bytes = await fetchCaptureBytes(
    "/captures/test.spz",
    new AbortController().signal,
    (message) => progress.push(message),
    async () =>
      new Response(new Uint8Array([1, 2, 3]), {
        headers: {
          "content-length": "8",
          "content-encoding": "gzip",
          "content-type": "application/octet-stream",
        },
      })
  );
  assert.deepEqual([...bytes], [1, 2, 3]);
  assert.ok(progress.at(-1).includes("MB"));
});
test("missing assets and truncated transfers report actionable errors", async () => {
  const signal = new AbortController().signal;
  await assert.rejects(
    fetchCaptureBytes(
      "/missing",
      signal,
      () => {},
      async () => new Response("missing", { status: 404 })
    ),
    /Capture file unavailable/
  );
  await assert.rejects(
    fetchCaptureBytes(
      "/short",
      signal,
      () => {},
      async () =>
        new Response(new Uint8Array([1]), {
          headers: { "content-length": "3" },
        })
    ),
    /incomplete/
  );
});
test("an aborted in-flight transfer is rejected through the owned promise", async () => {
  const abort = new AbortController();
  const bytes = fetchCaptureBytes(
    "/slow",
    abort.signal,
    () => {},
    async () =>
      new Response(
        new ReadableStream({
          start(controller) {
            abort.signal.addEventListener(
              "abort",
              () => controller.error(abort.signal.reason),
              { once: true }
            );
          },
        })
      )
  );
  const rejected = assert.rejects(bytes, { name: "AbortError" });
  abort.abort();
  await rejected;
});
