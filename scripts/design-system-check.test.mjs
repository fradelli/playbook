import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";

import { installedVersion, isOlder, LATEST_URL, PACKAGE, report } from "./design-system-check.mjs";

const playbookRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

describe("installedVersion", () => {
  test("reads the exact version", () => {
    assert.equal(installedVersion({ dependencies: { [PACKAGE]: "0.9.0" } }), "0.9.0");
    assert.equal(installedVersion({ dependencies: { [PACKAGE]: "1.0.0-next.2" } }), "1.0.0-next.2");
  });

  test("rejects a missing package or a range", () => {
    assert.throws(() => installedVersion({ dependencies: {} }), /does not depend on @fradelli\/ui/);
    assert.throws(() => installedVersion({ dependencies: { [PACKAGE]: "^0.9.0" } }), /exact @fradelli\/ui version; found "\^0.9.0"/);
    assert.throws(() => installedVersion({ dependencies: { [PACKAGE]: "latest" } }), /exact/);
  });
});

describe("report", () => {
  test("compares versions by their numbers", () => {
    assert.equal(isOlder("0.9.0", "0.10.0"), true);
    assert.equal(isOlder("0.9.0", "0.9.0"), false);
    assert.equal(isOlder("1.0.0", "0.9.9"), false);
  });

  test("is in sync on the latest release", () => {
    const result = report({ installed: "0.9.0", latest: "0.9.0" });
    assert.equal(result.inSync, true);
    assert.match(result.text, /installs `@fradelli\/ui@0.9.0`, the latest release/);
  });

  test("names both versions and the update command when the viewer is behind", () => {
    const result = report({ installed: "0.9.0", latest: "0.10.0" });
    assert.equal(result.inSync, false);
    assert.match(result.text, /installs `@fradelli\/ui@0.9.0`, but the latest release on npm is `0.10.0`/);
    assert.match(result.text, /npm install --save-exact @fradelli\/ui@0.10.0/);
  });

  test("asks the public registry, which needs no token", () => {
    assert.equal(LATEST_URL, "https://registry.npmjs.org/@fradelli%2fui/latest");
  });
});

describe("this repository", () => {
  test("the viewer pins exact versions, and its lockfile installs @fradelli/ui from public npm", () => {
    const manifest = JSON.parse(readFileSync(resolve(playbookRoot, "viewer/package.json"), "utf8"));
    const version = installedVersion(manifest);
    for (const [name, range] of Object.entries({ ...manifest.dependencies, ...manifest.devDependencies })) {
      assert.match(range, /^\d+\.\d+\.\d+$/, `${name} must be exact`);
    }
    const lock = JSON.parse(readFileSync(resolve(playbookRoot, "viewer/package-lock.json"), "utf8"));
    const entry = lock.packages[`node_modules/${PACKAGE}`];
    assert.equal(entry.version, version);
    assert.match(entry.resolved, /^https:\/\/registry\.npmjs\.org\//);
  });

  test("the root package needs no installed package", () => {
    const manifest = JSON.parse(readFileSync(resolve(playbookRoot, "package.json"), "utf8"));
    assert.equal(manifest.dependencies, undefined);
    assert.equal(manifest.devDependencies, undefined);
  });
});
