// Local server of the roadmap viewer. Serves viewer/, builds /data.json from the files on disk,
// and tells open pages over /events what to do: "change" redraws (a roadmap file or the commit changed),
// "reload" reloads (a page file changed), and "hello" names this server, so a page notices a restart.
// Usage: npm run roadmap:view [-- --port 4173] [--host 192.168.0.10]   (or PORT=4173).
// Listens on 127.0.0.1 unless --host says otherwise. viewer/start.mjs restarts it when its code changes.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildRoadmapData } from "../scripts/build-roadmap-view.mjs";
import { watchChanges } from "./watch-changes.mjs";

const viewerRoot = fileURLToPath(new URL(".", import.meta.url));
const repositoryRoot = resolve(viewerRoot, "..");
// What the page reads. A change under any of these redraws open pages.
const watched = ["projects", "standards", "templates", "README.md", "CLAUDE.md"];
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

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

const send = (event) => {
  for (const client of clients) client.write(`event: ${event}\ndata: {}\n\n`);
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

// Page files. start.mjs handles the server's own modules.
watchChanges(viewerRoot, { recursive: true }, (name) => {
  if (types[extname(name)]) pageChanged();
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
    clients.add(response);
    request.on("close", () => clients.delete(response));
    return;
  }

  const name = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
  const file = resolve(viewerRoot, name);
  const type = types[extname(file)];

  if (!file.startsWith(viewerRoot.endsWith(sep) ? viewerRoot : viewerRoot + sep) || !type || file.endsWith(".mjs")) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, { "cache-control": "no-store", "content-type": type });
    response.end(body);
  } catch {
    response.writeHead(404).end();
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
