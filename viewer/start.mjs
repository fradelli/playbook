// Starts the roadmap viewer and restarts it when its own code changes. Node.js keeps imported modules in
// memory, so viewer/server.mjs and scripts/ need a new process; every other change is handled by the server.
// It also runs `vite build --watch`, which rebuilds the page into viewer/dist/ when viewer/src/ changes.
// Usage: npm run roadmap:view [-- --port 4173] [--host 192.168.0.10]
import { fork } from "node:child_process";
import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { watchChanges } from "./watch-changes.mjs";

const viewerRoot = fileURLToPath(new URL(".", import.meta.url));
const server = resolve(viewerRoot, "server.mjs");
const vite = resolve(viewerRoot, "node_modules", "vite", "bin", "vite.js");
const given = process.argv.slice(2);

// The page build. Without the viewer packages the server still runs and shows how to install them.
let builder = null;
function build() {
  if (!existsSync(vite)) {
    console.log("The viewer packages are not installed. Run npm ci --prefix viewer, then start the viewer again.");
    return;
  }
  builder = fork(vite, ["build", "--watch", "--logLevel", "warn"], { cwd: viewerRoot });
  builder.on("exit", (code) => {
    builder = null;
    if (code) console.error("The page build stopped. Fix the error above, then start the viewer again.");
  });
}

let child = null;
let port = null; // The port of the first start. A restart uses the same one.
let restarting = false;
let timer = null;

function start() {
  const args = port === null ? given : [...given, "--port", String(port), "--same-port"];
  const own = fork(server, args);
  child = own;
  own.on("message", (message) => {
    port = message.port;
  });
  own.on("exit", (code) => {
    if (child === own) child = null;
    if (restarting) {
      restarting = false;
      start();
    } else if (port === null) {
      process.exit(code ?? 1); // It never started, for example because of a wrong option.
    } else {
      console.error("The viewer stopped. It starts again when viewer/server.mjs or scripts/ changes.");
    }
  });
}

function restart() {
  if (restarting) return;
  console.log("Viewer code changed, restarting.");
  if (!child) return start();
  restarting = true;
  child.kill();
}

function codeChanged(name) {
  const file = basename(name);
  if (!file.endsWith(".mjs") || file.endsWith(".test.mjs") || file === "start.mjs") return;
  clearTimeout(timer);
  timer = setTimeout(restart, 200);
}

watchChanges(viewerRoot, {}, codeChanged);
watchChanges(resolve(viewerRoot, "..", "scripts"), {}, codeChanged);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    child?.kill();
    builder?.kill();
    process.exit(0);
  });
}

// The build never outlives the viewer, also when the server stops on a wrong option.
process.on("exit", () => builder?.kill());

build();
start();
