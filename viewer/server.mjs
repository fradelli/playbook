// Local server of the roadmap viewer. Serves the page that Vite builds into viewer/dist/, builds /data.json
// from the files on disk, and tells open pages over /events what to do: "change" redraws (a roadmap file or
// the commit changed), "reload" reloads (the built page changed), "action" names an install or restart that
// the viewer needs, and "hello" names this server, so a page notices a restart.
// Usage: npm run roadmap:view [-- --port 4173] [--host 192.168.0.10]   (or PORT=4173).
// Listens on 127.0.0.1 unless --host says otherwise. viewer/start.mjs restarts it when its code changes and
// runs the Vite build. This file imports no package, so it runs before `npm ci --prefix viewer`.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
import { basename, dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildRoadmapData, documentWatchRoots } from "../scripts/build-roadmap-view.mjs";
import { brandArchive } from "../scripts/brand-archive.mjs";
import { readVersions } from "../scripts/design-system-versions.mjs";
import { isBrandFile } from "../scripts/project-profiles.mjs";
import { watchChanges } from "./watch-changes.mjs";

const viewerRoot = fileURLToPath(new URL(".", import.meta.url));
const repositoryRoot = resolve(viewerRoot, "..");
const pageRoot = join(viewerRoot, "dist");
// What the page reads. A change under any of these redraws open pages.
const watched = ["projects", ...documentWatchRoots];
// Files that the running viewer cannot pick up by itself: a change asks for an install or a restart.
const bootstrap = {
  "package.json": "viewer/package.json changed. Run npm ci --prefix viewer, then stop the viewer and start it again.",
  "package-lock.json": "viewer/package-lock.json changed. Run npm ci --prefix viewer, then stop the viewer and start it again.",
  "vite.config.ts": "viewer/vite.config.ts changed. Stop the viewer and start it again to build with it.",
  "tsconfig.json": "viewer/tsconfig.json changed. Stop the viewer and start it again.",
  "start.mjs": "viewer/start.mjs changed. Stop the viewer and start it again.",
};
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

// Shown until the first build exists. It reloads when the build appears, through the same /events.
const NOT_BUILT = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="dark" /><title>Roadmap · Fradelli</title></head>
<body style="font-family: system-ui, sans-serif; background: #0b0b0c; color: #f4f4f5; padding: 24px">
<h1 style="font-size: 20px">The roadmap page is not built yet</h1>
<p>When viewer packages are installed, <code>npm run roadmap:view</code> builds it and this page reloads.</p>
<p>Otherwise install them once with <code>npm ci --prefix viewer</code>, then stop the viewer and start it again.</p>
<script>new EventSource("events").addEventListener("reload", () => location.reload());</script>
</body></html>
`;

// The last value wins, so start.mjs can repeat --port for a restart.
function option(name, fallback) {
  const position = process.argv.lastIndexOf(name);
  if (position === -1) return fallback;
  const value = process.argv[position + 1];
  if (!value || value.startsWith("--")) fail(`${name} needs a value.`);
  return value;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const host = option("--host", "127.0.0.1");
const firstPort = Number(option("--port", process.env.PORT ?? 4173));
if (!Number.isInteger(firstPort) || firstPort < 1 || firstPort > 65535) fail("--port needs a number from 1 to 65535.");
// On a restart the port is fixed: wait for it instead of moving to the next one.
const samePort = process.argv.includes("--same-port");
const serverName = randomUUID();
const clients = new Set();
let cached = null;

function data() {
  cached ??= JSON.stringify(buildRoadmapData(repositoryRoot));
  return cached;
}

// The versions come from GitHub and npm, so they are read only when a project page asks, at most every five minutes.
// A roadmap change clears them, because a profile may point to another manifest.
let versionsRead = null;
function versions() {
  if (!versionsRead || Date.now() - versionsRead.at > 5 * 60_000) {
    const read = { at: Date.now(), result: readVersions(JSON.parse(data()).projects) };
    versionsRead = read;
    // A failed read is not kept, so the next page tries again.
    void read.result.then(({ latest, declared }) => {
      if (versionsRead === read && (!latest || declared.some((item) => item.error))) versionsRead = null;
    });
  }
  return versionsRead.result;
}

let action = null; // The message of the last bootstrap change, kept for pages that connect later.

const send = (event, payload = {}) => {
  for (const client of clients) client.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
};

// Editors and Git write in bursts; wait for the burst to end before telling the pages.
function afterBurst(action) {
  let timer = null;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(action, 150);
  };
}

const changed = afterBurst(() => {
  cached = null;
  versionsRead = null;
  send("change");
});
const pageChanged = afterBurst(() => send("reload"));

for (const target of watched) {
  try {
    watchChanges(join(repositoryRoot, target), { recursive: true }, changed);
  } catch {
    // A missing folder (templates/, for example) is simply not watched.
  }
}

// The built page. Vite writes it; start.mjs handles the server's own modules.
mkdirSync(pageRoot, { recursive: true });
watchChanges(pageRoot, { recursive: true }, (name) => {
  if (types[extname(name)]) pageChanged();
});

// Manifest and bootstrap files, in viewer/ itself (not below it).
watchChanges(viewerRoot, {}, (name) => {
  if (!bootstrap[name]) return;
  action = bootstrap[name];
  send("action", { message: action });
});

// The checked-out commit: Git appends to this log on a commit, pull, checkout, or reset. In a worktree
// `.git` is a file, so Git says where the log is.
try {
  const log = execFileSync("git", ["rev-parse", "--git-path", "logs/HEAD"], {
    cwd: repositoryRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
  watchChanges(dirname(resolve(repositoryRoot, log)), {}, (name) => {
    if (name === "HEAD") changed();
  });
} catch {
  // Outside a Git repository, or before its first commit, the page shows no commit.
}

async function handle(request, response) {
  const url = new URL(request.url ?? "/", "http://localhost");

  if (url.pathname === "/data.json") {
    try {
      response.writeHead(200, { "cache-control": "no-store", "content-type": "application/json; charset=utf-8" });
      response.end(data());
    } catch (error) {
      response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      response.end(`Could not read the roadmap: ${error.message}`);
    }
    return;
  }

  if (url.pathname === "/events") {
    response.writeHead(200, {
      "cache-control": "no-store",
      connection: "keep-alive",
      "content-type": "text/event-stream",
    });
    response.write(`retry: 1000\nevent: hello\ndata: ${serverName}\n\n`);
    if (action) response.write(`event: action\ndata: ${JSON.stringify({ message: action })}\n\n`);
    clients.add(response);
    request.on("close", () => clients.delete(response));
    return;
  }

  if (url.pathname === "/design-system.json") {
    response.writeHead(200, { "cache-control": "no-store", "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(await versions()));
    return;
  }

  // Brand kits: /brands/<id>.zip is built on request, and /brands/<id>/<file> serves only a file of that kit.
  const kit = url.pathname.match(/^\/brands\/([a-z][a-z0-9-]*)(?:\.zip|\/(.+))$/);
  if (kit) {
    const [, id, path] = kit;
    if (!path) {
      const archive = brandArchive(repositoryRoot, id);
      if (!archive) return void response.writeHead(404).end();
      response.writeHead(200, {
        "cache-control": "no-store",
        "content-disposition": `attachment; filename="${id}-brand-kit.zip"`,
        "content-type": "application/zip",
      });
      response.end(archive);
      return;
    }
    const extension = extname(path);
    const type = [".md", ".txt"].includes(extension) ? "text/plain; charset=utf-8"
      : extension === ".zip" ? "application/zip" : types[extension];
    if (!type || !isBrandFile(repositoryRoot, id, path)) return void response.writeHead(404).end();
    const headers = { "cache-control": "no-store", "content-type": type };
    if (extension === ".zip") headers["content-disposition"] = `attachment; filename="${basename(path)}"`;
    response.writeHead(200, headers);
    response.end(await readFile(join(repositoryRoot, "brands", id, path)));
    return;
  }

  const name = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
  const file = resolve(pageRoot, name);
  const type = types[extname(file)];

  if (!file.startsWith(pageRoot + sep) || !type) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, { "cache-control": "no-store", "content-type": type });
    response.end(body);
  } catch {
    if (name === "index.html") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": types[".html"] });
      response.end(NOT_BUILT);
    } else response.writeHead(404).end();
  }
}

// The addresses another computer can use, when the server listens on every one.
function addresses() {
  if (host !== "0.0.0.0") return [host];
  const external = Object.values(networkInterfaces())
    .flat()
    .filter((item) => item.family === "IPv4" && !item.internal);
  return ["127.0.0.1", ...external.map((item) => item.address)];
}

const urlHost = (address) => (address.includes(":") ? `[${address}]` : address);

function listen(port, attemptsLeft) {
  const server = createServer((request, response) => void handle(request, response));
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
      if (samePort) setTimeout(() => listen(port, attemptsLeft - 1), 300);
      else listen(port + 1, attemptsLeft - 1);
    } else fail(`Could not listen on ${host}, port ${port}: ${error.code ?? error.message}`);
  });
  server.listen(port, host, () => {
    process.send?.({ port });
    const { tasks, epics, projects } = JSON.parse(data());
    console.log(`Roadmap: ${projects.length} projects, ${epics.length} epics, ${tasks.length} tasks.`);
    for (const address of addresses()) console.log(`Open http://${urlHost(address)}:${port}/`);
    console.log("Updates live as files change; Ctrl+C stops.");
    if (host !== "127.0.0.1") console.log("Other computers in the network can read this page, including uncommitted text.");
  });
}

// Started by start.mjs: do not outlive it.
process.on("disconnect", () => process.exit(0));

listen(firstPort, 10);
