import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

// Reuse tooling supplied by the project's installed tsx and Next.js packages.
const require = createRequire(import.meta.url);
const { build } = createRequire(require.resolve("tsx/package.json"))("esbuild");
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = join(project, "public");
const venueMode = process.argv[2] === "--venues";
const selectedIds = venueMode
  ? process.argv.slice(3).filter((value) => !value.startsWith("--"))
  : [];
const calibration = venueMode && process.argv.includes("--calibrate");
const verify = venueMode && process.argv.includes("--verify");
const temporary = await mkdtemp(join(tmpdir(), "vowscape-previews-"));
let browser, socket, server;

class DevTools {
  sequence = 0;
  pending = new Map();
  constructor(socket) {
    this.socket = socket;
    socket.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (!message.id) {
        if (message.method === "Runtime.exceptionThrown")
          console.error(
            message.params.exceptionDetails.exception?.description ??
              message.params.exceptionDetails.text
          );
        if (message.method === "Runtime.consoleAPICalled") {
          const values = message.params.args
            .map((argument) => argument.value ?? argument.description)
            .join(" ");
          if (
            message.params.type === "error" ||
            values.startsWith("Venue preview:")
          )
            console.log(values);
        }
        return;
      }
      const callback = this.pending.get(message.id);
      if (!callback) return;
      this.pending.delete(message.id);
      clearTimeout(callback.timer);
      if (message.error) callback.reject(new Error(message.error.message));
      else callback.resolve(message.result);
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.sequence;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`${method} timed out`));
      }, 180_000);
      this.pending.set(id, { resolve, reject, timer });
      this.socket.send(
        JSON.stringify({
          id,
          method,
          params,
          ...(sessionId ? { sessionId } : {}),
        })
      );
    });
  }
  async evaluate(expression, sessionId) {
    const result = await this.send(
      "Runtime.evaluate",
      { expression, awaitPromise: true, returnByValue: true },
      sessionId
    );
    if (result.exceptionDetails)
      throw new Error(
        result.exceptionDetails.exception?.description ??
          result.exceptionDetails.text
      );
    return result.result.value;
  }
}

async function chromeBinary() {
  const candidates = [
    process.env.CHROME_BIN,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const path of candidates) {
    try {
      await access(path);
      return path;
    } catch {
      /* Try the next supported installation. */
    }
  }
  throw new Error(
    "Chrome/Chromium was not found. Set CHROME_BIN to its executable path."
  );
}

try {
  const bundle = join(temporary, "render.js");
  await build({
    entryPoints: [
      join(
        project,
        venueMode
          ? "scripts/previews/render-venue.ts"
          : "scripts/previews/render-object.ts"
      ),
    ],
    outfile: bundle,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2022",
  });
  const javascript = await readFile(bundle);
  server = createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, "http://localhost").pathname;
      if (pathname === "/") {
        response.setHeader("content-type", "text/html");
        response.end(
          '<!doctype html><meta charset="utf-8"><script defer src="/render.js"></script>'
        );
        return;
      }
      if (pathname === "/render.js") {
        response.setHeader("content-type", "text/javascript");
        response.end(javascript);
        return;
      }
      const path = resolve(publicRoot, `.${decodeURIComponent(pathname)}`);
      if (!path.startsWith(`${publicRoot}/`)) {
        response.writeHead(403).end();
        return;
      }
      const info = await stat(path);
      if (!info.isFile()) {
        response.writeHead(404).end();
        return;
      }
      response.setHeader(
        "content-type",
        extname(path) === ".glb"
          ? "model/gltf-binary"
          : "application/octet-stream"
      );
      response.setHeader("content-length", info.size);
      createReadStream(path).pipe(response);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const binary = await chromeBinary();
  browser = spawn(
    binary,
    [
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      ...(venueMode && process.platform === "darwin"
        ? ["--use-angle=metal"]
        : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]),
      "--remote-debugging-port=0",
      `--user-data-dir=${join(temporary, "profile")}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] }
  );
  const endpoint = await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(
      () => reject(new Error(`Chrome did not start: ${output.slice(-1000)}`)),
      20_000
    );
    browser.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    browser.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited (${code}): ${output.slice(-1000)}`));
    });
    browser.stderr.on("data", (chunk) => {
      output += chunk;
      const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
  });
  socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  const cdp = new DevTools(socket);
  const { targetId } = await cdp.send("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await cdp.send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send("Runtime.enable", {}, sessionId);
  await cdp.send("Page.navigate", { url: origin }, sessionId);
  await cdp.evaluate(
    'new Promise((resolve, reject) => { const started = Date.now(); const check = () => { if (window.previewReady) resolve(true); else if (Date.now() - started > 30000) reject(new Error("Preview renderer did not initialize")); else setTimeout(check, 50); }; check(); })',
    sessionId
  );
  if (verify)
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false },
      sessionId
    );
  const reports = [];
  const available = await cdp.evaluate("window.previewVariants", sessionId);
  const variants = selectedIds.length
    ? available.filter(({ kind }) => selectedIds.includes(kind))
    : available;
  if (!variants.length) throw new Error("No matching preview variants.");
  await mkdir(join(publicRoot, venueMode ? "venue-previews" : "previews"), {
    recursive: true,
  });
  for (const { kind, female } of variants) {
    const result = await cdp.evaluate(
      `window.renderPreview(${JSON.stringify(kind)}, ${JSON.stringify(female)}, ${JSON.stringify(calibration)})`,
      sessionId
    );
    const png = Buffer.from(result.dataUrl.split(",")[1], "base64");
    if (venueMode && (await sharp(png).stats()).entropy < 2)
      throw new Error(
        `Capture ${kind} produced an empty or unprepared preview.`
      );
    const output = await sharp(png)
      .webp({ quality: 88, alphaQuality: 100, effort: 6 })
      .toBuffer();
    await writeFile(join(publicRoot, result.path), output);
    console.log(`${result.path}: ${(output.length / 1024).toFixed(1)} KB`);
    for (const [label, dataUrl] of Object.entries(
      result.calibrationViews ?? {}
    )) {
      const diagnostic = await sharp(
        Buffer.from(dataUrl.split(",")[1], "base64")
      )
        .webp({ quality: 88 })
        .toBuffer();
      await writeFile(
        join(project, "docs/assets", `${kind}-${label}.webp`),
        diagnostic
      );
      console.log(`Calibration: docs/assets/${kind}-${label}.webp`);
    }
  }
  if (verify) {
    // Exercise the actual shared scene and editor, not a separate preview-only implementation.
    for (const { kind } of variants) {
      const report = await cdp.evaluate(
        `window.verifyVenue(${JSON.stringify(kind)})`,
        sessionId
      );
      const screenshot = await cdp.send(
        "Page.captureScreenshot",
        {
          format: "png",
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: 1280, height: 800, scale: 1 },
        },
        sessionId
      );
      const screenshotBytes = Buffer.from(screenshot.data, "base64");
      if ((await sharp(screenshotBytes).stats()).entropy < 2)
        throw new Error(`Shared editor ${kind} did not render.`);
      await writeFile(
        join(project, "docs/assets", `${kind}-editor.webp`),
        await sharp(screenshotBytes).webp({ quality: 85 }).toBuffer()
      );
      reports.push(report);
      await cdp.evaluate("window.disposeVerifiedVenue()", sessionId);
      console.log(`Shared editor verified: ${kind}`);
    }
    await writeFile(
      join(project, "docs/assets/venue-controls-verification.json"),
      JSON.stringify(
        { checkedAt: new Date().toISOString(), reports },
        null,
        2
      ) + "\n"
    );
  }
  await cdp.send("Target.closeTarget", { targetId });
  console.log(
    `Generated ${variants.length} thumbnails from the editor's actual models.`
  );
} finally {
  socket?.close();
  if (browser && browser.exitCode === null) {
    browser.kill();
    await new Promise((resolve) => {
      const timer = setTimeout(resolve, 3000);
      browser.once("exit", () => {
        clearTimeout(timer);
        resolve();
      });
    });
  }
  if (server) {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
  await rm(temporary, {
    recursive: true,
    force: true,
    maxRetries: 3,
    retryDelay: 200,
  });
}
