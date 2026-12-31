// Runs the real viewer on a copy of viewer/ and scripts/, in a temporary Git repository and its worktree.
// The copy leaves out viewer/node_modules and viewer/dist: the server and start.mjs must run without the
// viewer packages, and the tests write a small stand-in for the built page in viewer/dist/.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import {
  appendFileSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { get } from "node:http";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, test } from "node:test";

const playbookRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TIMEOUT = 15_000;
const WHOLE_SECOND = new Date("2026-01-01T00:00:00Z");
const READ = [
  "viewer/server.mjs",
  "viewer/start.mjs",
  "viewer/src/App.tsx",
  "viewer/dist/index.html",
  "viewer/dist/assets/index.js",
  "scripts/roadmap-map.mjs",
  "projects/playbook/README.md",
];
let base;
let main;
let worktree;

const git = (cwd, ...args) =>
  execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", ...args], {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();

async function until(read, what) {
  const end = Date.now() + TIMEOUT;
  while (Date.now() < end) {
    const value = await read();
    if (value) return value;
    await new Promise((done) => setTimeout(done, 50));
  }
  throw new Error(`Timed out waiting for ${what}`);
}

const freePort = () =>
  new Promise((done) => {
    const probe = createServer().listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });

async function startViewer(cwd, args) {
  const child = spawn(process.execPath, ["viewer/start.mjs", ...args], { cwd, stdio: ["ignore", "pipe", "pipe"] });
  const viewer = { child, output: "" };
  for (const stream of [child.stdout, child.stderr]) stream.on("data", (chunk) => (viewer.output += chunk));
  viewer.exit = new Promise((done) => child.once("exit", done));
  return viewer;
}

async function stopViewer(viewer) {
  viewer.child.kill();
  await viewer.exit;
}

// Collects the events of /events and connects again when the server restarts, as a browser does.
function listenTo(url) {
  const seen = [];
  let closed = false;
  let request;
  let waiting = null;
  const again = () => {
    waiting ??= setTimeout(connect, 100);
  };
  const connect = () => {
    waiting = null;
    if (closed) return;
    request = get(`${url}events`, (response) => {
      let text = "";
      response.on("data", (chunk) => {
        text += chunk;
        const parts = text.split("\n\n");
        text = parts.pop();
        for (const part of parts) {
          const name = part.match(/^event: (.*)$/m)?.[1];
          if (name) seen.push({ name, data: part.match(/^data: (.*)$/m)?.[1] });
        }
      });
      response.on("close", again);
      response.on("error", () => {});
    });
    request.on("error", again);
  };
  connect();
  return {
    seen,
    names: () => seen.map((event) => event.name),
    hellos: () => seen.filter((event) => event.name === "hello").map((event) => event.data),
    close: () => {
      closed = true;
      request.destroy();
    },
  };
}

const json = async (url) => (await fetch(`${url}data.json`)).json();
const quiet = () => new Promise((done) => setTimeout(done, 600));

before(() => {
  base = mkdtempSync(join(tmpdir(), "roadmap-viewer-"));
  main = join(base, "main");
  worktree = join(base, "worktree");
  const installed = [join(playbookRoot, "viewer", "node_modules"), join(playbookRoot, "viewer", "dist")];
  for (const folder of ["viewer", "scripts"]) {
    cpSync(join(playbookRoot, folder), join(main, folder), { recursive: true, filter: (source) => !installed.includes(source) });
  }
  mkdirSync(join(main, "viewer", "dist", "assets"), { recursive: true });
  writeFileSync(join(main, "viewer", "dist", "index.html"), '<!doctype html><script type="module" src="assets/index.js"></script>\n');
  writeFileSync(join(main, "viewer", "dist", "assets", "index.js"), "// Built page.\n");
  writeFileSync(join(main, "viewer", "dist", "assets", "index.css"), "/* Built page. */\n");
  mkdirSync(join(main, "projects", "playbook"), { recursive: true });
  writeFileSync(join(main, "projects", "playbook", "README.md"), "# Playbook roadmap\n");
  writeFileSync(join(main, "package.json"), '{ "type": "module" }\n');
  mkdirSync(join(main, "brands", "suna", "exports"), { recursive: true });
  writeFileSync(join(main, "brands", "suna", "README.md"), "# Suna brand guide\n");
  writeFileSync(join(main, "brands", "suna", "exports", "logo.png"), "image");
  mkdirSync(join(main, "docs", "agents"), { recursive: true });
  writeFileSync(join(main, "docs", "agents", "rules.md"), "# Shared rules\n");
  git(main, "init", "-q");
  git(main, "add", "-A");
  git(main, "commit", "-q", "-m", "first");
  git(main, "worktree", "add", "-q", worktree, "-b", "other");
});

after(() => rmSync(base, { force: true, recursive: true, maxRetries: 10, retryDelay: 200 }));

for (const place of ["main checkout", "worktree"]) {
  describe(`viewer in a ${place}`, () => {
    let cwd;
    let port;
    let url;
    let viewer;
    let live;

    before(async () => {
      cwd = place === "worktree" ? worktree : main;
      // A whole second survives utimes, which keeps milliseconds only.
      for (const file of READ) utimesSync(join(cwd, file), WHOLE_SECOND, WHOLE_SECOND);
      port = await freePort();
      url = `http://127.0.0.1:${port}/`;
      viewer = await startViewer(cwd, ["--port", String(port)]);
      await until(() => viewer.output.includes(`Open ${url}`), `the viewer to start:\n${viewer.output}`);
      live = listenTo(url);
      await until(() => live.hellos().length === 1, "the first hello");
      await quiet();
    });

    after(async () => {
      live.close();
      await stopViewer(viewer);
    });

    // On Windows a read updates an old access time, and the file watcher reports that as a change.
    test("ignores a file that is only read", async () => {
      const start = live.seen.length;
      for (const file of READ) {
        const path = join(cwd, file);
        const { mtimeMs } = statSync(path);
        utimesSync(path, new Date(Date.now() - 5 * 3600_000), WHOLE_SECOND);
        assert.equal(statSync(path).mtimeMs, mtimeMs, "only the access time changes");
        readFileSync(path);
      }
      await new Promise((done) => setTimeout(done, 2000));
      assert.deepEqual(live.seen.slice(start), []);
      assert.doesNotMatch(viewer.output, /Viewer code changed/);
    });

    test("sees a new folder, a renamed file, and a deleted file", async () => {
      const folder = join(cwd, "projects", "playbook", "epics", "E00-new");
      for (const act of [
        () => {
          mkdirSync(folder, { recursive: true });
          writeFileSync(join(folder, "README.md"), "# New\n");
        },
        () => renameSync(join(folder, "README.md"), join(folder, "OTHER.md")),
        () => rmSync(join(folder, "OTHER.md")),
        () => writeFileSync(join(folder, "LAST.md"), "# Last\n"),
        () => rmSync(folder, { recursive: true }),
      ]) {
        const start = live.seen.length;
        act();
        await until(() => live.names().slice(start).includes("change"), "a change event");
        await quiet();
      }
    });

    test("redraws, without a reload, when a roadmap file changes", async () => {
      const start = live.seen.length;
      appendFileSync(join(cwd, "projects", "playbook", "README.md"), "\nText.\n");
      await until(() => live.names().slice(start).includes("change"), "a change event");
      await quiet();
      assert.deepEqual([...new Set(live.names().slice(start))], ["change"]);
    });

    test("redraws and updates a guide when watched library content changes", async () => {
      const since = live.seen.length;
      const path = "docs/agents/rules.md";
      appendFileSync(join(cwd, path), "\nUpdated library guide.\n");
      await until(() => live.names().slice(since).includes("change"), "library change event");
      const guide = (await json(url)).documents.find((document) => document.path === path);
      assert.equal(guide.section, "Guides");
      assert.match(guide.markdown, /Updated library guide/);
    });

    test("reloads when the built page changes", async () => {
      for (const file of ["dist/assets/index.css", "dist/assets/index.js", "dist/index.html"]) {
        const start = live.seen.length;
        appendFileSync(join(cwd, "viewer", file), "\n");
        await until(() => live.names().slice(start).includes("reload"), `a reload after ${file}`);
        await quiet();
        assert.deepEqual([...new Set(live.names().slice(start))], ["reload"], file);
      }
    });

    // The Vite build turns a source change into a change of dist/; the server only follows dist/.
    test("ignores a page source file until it is built", async () => {
      const start = live.seen.length;
      appendFileSync(join(cwd, "viewer", "src", "App.tsx"), "\n");
      await new Promise((done) => setTimeout(done, 1500));
      assert.deepEqual(live.seen.slice(start), []);
    });

    test("serves the built page and says how to build it when it is missing", async () => {
      assert.match(await (await fetch(url)).text(), /assets\/index\.js/);
      assert.match(viewer.output, /npm ci --prefix viewer/);
      const page = join(cwd, "viewer", "dist", "index.html");
      const saved = readFileSync(page);
      rmSync(page);
      try {
        assert.match(await (await fetch(url)).text(), /not built yet/);
        assert.equal((await fetch(`${url}server.mjs`)).status, 404);
      } finally {
        writeFileSync(page, saved);
        await quiet();
      }
    });

    test("serves only the files of a brand kit, and its ZIP", async () => {
      const get = (path) => fetch(`${url}brands/${path}`);
      const image = await get("suna/exports/logo.png");
      assert.equal(image.headers.get("content-type"), "image/png");
      assert.equal(await image.text(), "image");
      const variant = "variants/solid";
      const brandRoot = join(cwd, "brands", "suna");
      const mascot = join(brandRoot, "mascot", "v1");
      mkdirSync(join(mascot, "footvolley"), { recursive: true });
      for (const name of ["portrait.png", "README.md", "master-prompt.txt", "draft.png",
        "footvolley/shark.png", "footvolley/chest-reception.png", "footvolley/header.png",
        "footvolley/bicycle-kick.png", "footvolley/README.md", "footvolley/draft.png"]) {
        writeFileSync(join(mascot, name), name);
        const response = await get(`suna/mascot/v1/${name}`);
        assert.equal(response.status, name.endsWith("draft.png") ? 404 : 200);
        if (response.ok) assert.equal(await response.text(), name);
      }
      const original = Buffer.from("supplied ZIP bytes");
      mkdirSync(join(brandRoot, variant, "exports"), { recursive: true });
      writeFileSync(join(brandRoot, "brand.json"), JSON.stringify({
        schemaVersion: 1, name: "suna", meaning: "Sand.", colors: [],
        variant: { label: "Solid", folder: variant, colors: [] },
      }));
      writeFileSync(join(brandRoot, variant, "exports", "logo.png"), "solid image");
      writeFileSync(join(brandRoot, `${variant}.zip`), original);
      assert.equal(await (await get(`suna/${variant}/exports/logo.png`)).text(), "solid image");
      const solid = await get(`suna/${variant}.zip`);
      assert.equal(solid.headers.get("content-disposition"), 'attachment; filename="solid.zip"');
      assert.deepEqual(Buffer.from(await solid.arrayBuffer()), original);
      assert.equal((await get("suna/variants/unknown.zip")).status, 404);
      const archive = await get("suna.zip");
      assert.equal(archive.headers.get("content-disposition"), 'attachment; filename="suna-brand-kit.zip"');
      assert.equal(Buffer.from(await archive.arrayBuffer()).toString("latin1", 0, 2), "PK");
      for (const path of ["other.zip", "suna/brand.json", "suna/..%2f..%2fpackage.json"]) assert.equal((await get(path)).status, 404, path);
      await quiet();
    });

    test("restarts on the same port when the server or a script changes", async () => {
      for (const file of ["viewer/server.mjs", "scripts/build-roadmap-view.mjs", "scripts/roadmap-map.mjs"]) {
        const known = live.hellos().at(-1);
        appendFileSync(join(cwd, file), "\n");
        await until(() => live.hellos().at(-1) !== known, `a restart after ${file}`);
        assert.equal((await fetch(url)).status, 200);
        await quiet();
      }
    });

    test("starts again after a script with an error is fixed", async () => {
      const file = join(cwd, "scripts", "roadmap-map.mjs");
      const known = live.hellos().at(-1);
      cpSync(file, join(base, "saved.mjs"));
      writeFileSync(file, "this is not JavaScript\n");
      await until(() => viewer.output.includes("The viewer stopped."), "the viewer to stop");
      cpSync(join(base, "saved.mjs"), file);
      await until(() => live.hellos().at(-1) !== known, "the viewer to start again");
      assert.equal((await fetch(url)).status, 200);
      await quiet();
    });

    test("shows a commit that changes no watched file", async () => {
      const start = live.seen.length;
      git(cwd, "commit", "-q", "--allow-empty", "-m", "empty");
      const head = git(cwd, "rev-parse", "--short", "HEAD");
      await until(() => live.names().slice(start).includes("change"), "a change event");
      assert.equal((await json(url)).commit, head);
    });

    test("shows a pulled commit", async () => {
      const other = join(base, `clone-${place === "worktree" ? "b" : "a"}`);
      const branch = git(cwd, "branch", "--show-current");
      git(base, "clone", "-q", "--branch", branch, main, other);
      git(other, "commit", "-q", "--allow-empty", "-m", "elsewhere");
      const start = live.seen.length;
      git(cwd, "pull", "-q", "--ff-only", other, branch);
      await until(() => live.names().slice(start).includes("change"), "a change event");
      assert.equal((await json(url)).commit, git(other, "rev-parse", "--short", "HEAD"));
    });

    // Runs last: the request for an install stays until the viewer starts again.
    test("asks for an install when the viewer manifest changes, also on a new connection", async () => {
      const start = live.seen.length;
      appendFileSync(join(cwd, "viewer", "package-lock.json"), "\n");
      await until(() => live.names().slice(start).includes("action"), "an action event");
      const event = live.seen.slice(start).find((item) => item.name === "action");
      assert.match(JSON.parse(event.data).message, /npm ci --prefix viewer/);
      const late = listenTo(url);
      try {
        await until(() => late.names().includes("action"), "the action on a new connection");
      } finally {
        late.close();
      }
    });
  });
}

describe("options", () => {
  test("keeps the port it moved to, even when the first one becomes free", async () => {
    const port = await freePort();
    const busy = createServer();
    await new Promise((done) => busy.listen(port, "127.0.0.1", done));
    const viewer = await startViewer(main, ["--port", String(port)]);
    try {
      await until(() => /Open http:\/\/127\.0\.0\.1:\d+\//.test(viewer.output), "the viewer to start");
      const used = Number(viewer.output.match(/Open http:\/\/127\.0\.0\.1:(\d+)\//)[1]);
      assert.notEqual(used, port);
      await new Promise((done) => busy.close(done));
      await quiet();
      appendFileSync(join(main, "viewer", "server.mjs"), "\n");
      await until(() => viewer.output.match(/Open http:/g).length === 2, "the restart");
      assert.equal(Number(viewer.output.match(/Open http:\/\/127\.0\.0\.1:(\d+)\//g)[1].match(/:(\d+)\//)[1]), used);
    } finally {
      await stopViewer(viewer);
    }
  });

  test("stops with a message on a wrong option", async () => {
    for (const [args, message] of [
      [["--port", "abc"], /--port needs a number/],
      [["--host"], /--host needs a value/],
      [["--host", "203.0.113.1"], /Could not listen on 203\.0\.113\.1/],
    ]) {
      const viewer = await startViewer(main, args);
      assert.equal(await viewer.exit, 1, args.join(" "));
      assert.match(viewer.output, message);
    }
  });
});
