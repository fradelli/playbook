// Starts the roadmap viewer and restarts it when its own code changes. Node.js keeps imported modules in
// memory, so viewer/server.mjs and scripts/ need a new process; every other change is handled by the server.
// Usage: npm run roadmap:view [-- --port 4173] [--host 192.168.0.10]
import { fork } from "node:child_process";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { watchChanges } from "./watch-changes.mjs";

const viewerRoot = fileURLToPath(new URL(".", import.meta.url));
const server = resolve(viewerRoot, "server.mjs");
const given = process.argv.slice(2);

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
    process.exit(0);
  });
}

start();
