import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { afterEach, beforeEach, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { crc32 } from "node:zlib";

import { brandArchive } from "./brand-archive.mjs";
import { buildRoadmapData } from "./build-roadmap-view.mjs";
import { LATEST_URL } from "./design-system-check.mjs";
import { declaredVersion, readVersions } from "./design-system-versions.mjs";
import { brandFiles, checkProfiles, readBrands, readProfile } from "./project-profiles.mjs";

const playbookRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PNG = Buffer.concat([Buffer.from("\x89PNG\r\n\x1a\n\0\0\0\rIHDR", "latin1"), Buffer.from([0, 0, 2, 0, 0, 0, 1, 0])]);
const PROFILE = {
  schemaVersion: 1,
  summary: "Tracks sand sports.",
  links: [{ label: "Repository", url: "https://github.com/fradelli/x" }],
  brand: "suna",
  designSystem: { repository: "fradelli/x", branches: ["develop", "main"], manifest: "package.json" },
};
const BRAND = { schemaVersion: 1, name: "suna", meaning: "Sand.", colors: [{ name: "Gold", value: "#FFD21A" }] };
let root;

function write(path, content) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), typeof content === "string" || Buffer.isBuffer(content) ? content : JSON.stringify(content));
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "profiles-"));
  write("projects/suna/README.md", "# Suna roadmap\n");
  write("projects/suna/profile.json", PROFILE);
  write("brands/suna/brand.json", BRAND);
  write("brands/suna/README.md", "# Suna brand guide\n\nGold is `#FFD21A`.\n");
  write("brands/suna/exports/symbol/suna-transparent-512.png", PNG);
  for (const layout of ["horizontal", "stacked"]) {
    for (const on of ["dark", "light"]) write(`brands/suna/exports/lockup/suna-${layout}-on-${on}-2048.png`, PNG);
  }
});
afterEach(() => rmSync(root, { force: true, recursive: true }));

const errors = () => checkProfiles(root, ["suna", "kaizen"]);

describe("project profiles and brands", () => {
  test("accept a valid profile and a project without one", () => {
    assert.deepEqual(errors(), []);
    assert.deepEqual(readProfile(root, "kaizen"), { profile: null, error: null });
  });

  test("refuse a copied design system version", () => {
    write("projects/suna/profile.json", { ...PROFILE, designSystem: { ...PROFILE.designSystem, version: "0.10.0" } });
    assert.match(errors().join(), /unknown field version/);
  });

  test("refuse a manifest or branch that leaves the repository", () => {
    for (const change of [{ manifest: "../package.json" }, { branches: [".."] }, { repository: "fradelli/../x" }]) {
      write("projects/suna/profile.json", { ...PROFILE, designSystem: { ...PROFILE.designSystem, ...change } });
      assert.equal(errors().length, 1, JSON.stringify(change));
    }
  });

  test("keep the viewer working with a profile that has an error", () => {
    write("projects/suna/profile.json", "{");
    const [project] = buildRoadmapData(root).projects;
    assert.equal(project.profile, null);
    assert.match(project.profileError, /projects\/suna\/profile\.json/);
  });

  test("report a missing brand, a missing preview, and a damaged image", () => {
    write("projects/suna/profile.json", { ...PROFILE, brand: "other" });
    rmSync(join(root, "brands/suna/exports/lockup/suna-stacked-on-dark-2048.png"));
    write("brands/suna/exports/symbol/suna-transparent-512.png", "not an image");
    const text = errors().join("\n");
    assert.match(text, /brands\/other\/ does not exist/);
    assert.match(text, /suna-stacked-on-dark-2048\.png: missing/);
    assert.match(text, /suna-transparent-512\.png: not a PNG file/);
  });

  test("refuse a design system color copied into a guide", () => {
    write("brands/suna/README.md", "# Guide\n\n`#ffd21a` and `#0B0B0C`\n");
    assert.deepEqual(errors(), [
      "brands/suna/README.md: #0B0B0C is not an artwork color of brand.json; link to the design system for shared colors",
    ]);
  });

  test("publish the brand, its image sizes, and its guide", () => {
    const [brand] = readBrands(root);
    assert.equal(brand.assets.length, 5);
    assert.deepEqual(brand.assets[0], { path: "exports/lockup/suna-horizontal-on-dark-2048.png", width: 512, height: 256 });
    const guide = buildRoadmapData(root).documents.find(({ path }) => path === "brands/suna/README.md");
    assert.deepEqual([guide.section, guide.kind], ["Brands", "Brand"]);
  });

  test("provide one complete prompt per approved mascot image", () => {
    const { mascot, assets } = readBrands(playbookRoot).find(({ id }) => id === "fradelli");
    const images = assets.filter(({ path }) => path.startsWith("mascot/")).map(({ path }) => path);
    assert.equal(images.length, 11);
    assert.deepEqual(Object.keys(mascot.scenes).sort(), images.sort());
    for (const [path, text] of Object.entries(mascot.scenes)) {
      const original = /\/(portrait|presentation|cover)\.png$/.test(path);
      assert.equal(text.split(mascot.master).length, original ? 1 : 2, path);
      assert.ok(text.length > mascot.master.length, path);
    }
  });

  test("list only files of a kit", () => {
    write("brands/suna/notes.txt", "private");
    assert.ok(!brandFiles(root, "suna").includes("notes.txt"));
    assert.ok(!brandFiles(root, "suna").includes("brand.json"));
    assert.deepEqual(brandFiles(root, ".."), []);
  });
});

describe("brand archive", () => {
  test("holds every file of the kit with its bytes, the same way each time", () => {
    const archive = brandArchive(root, "suna");
    assert.deepEqual(archive, brandArchive(root, "suna"));
    const names = [];
    let position = 0;
    while (archive.readUInt32LE(position) === 0x04034b50) {
      const size = archive.readUInt32LE(position + 18);
      const start = position + 30 + archive.readUInt16LE(position + 26);
      names.push(archive.toString("utf8", position + 30, start));
      assert.equal(crc32(archive.subarray(start, start + size)), archive.readUInt32LE(position + 14));
      position = start + size;
    }
    assert.deepEqual(names, brandFiles(root, "suna").map((path) => `suna-brand-kit/${path}`));
    assert.equal(archive.readUInt32LE(position), 0x02014b50);
    assert.equal(archive.readUInt32LE(archive.length - 6), position);
  });

  test("does not exist for an unknown brand", () => assert.equal(brandArchive(root, "other"), null));
});

describe("design system versions", () => {
  const project = { id: "suna", profile: PROFILE };
  const answers = (table) => async (url) => {
    const body = table[url];
    return body ? { ok: true, json: async () => body } : { ok: false, status: 404 };
  };
  const manifest = (branch) => `https://raw.githubusercontent.com/fradelli/x/${branch}/package.json`;

  test("come from the manifest of each branch", async () => {
    const result = await readVersions(
      [project, { id: "kaizen", profile: null }],
      answers({
        [LATEST_URL]: { version: "0.10.0" },
        [manifest("develop")]: { dependencies: { "@fradelli/ui": "0.10.0" } },
        [manifest("main")]: { dependencies: { "@fradelli/ui": "0.5.0" } },
      }),
    );
    assert.equal(result.latest, "0.10.0");
    assert.deepEqual(result.declared.map(({ project: id, branch, version }) => [id, branch, version]), [
      ["suna", "develop", "0.10.0"],
      ["suna", "main", "0.5.0"],
    ]);
  });

  test("tell a manifest that can't be read from one without the design system", async () => {
    const result = await readVersions([project], answers({ [manifest("main")]: { dependencies: {} } }));
    assert.equal(result.latest, null);
    assert.match(result.declared[0].error, /404/);
    assert.deepEqual([result.declared[1].version, result.declared[1].error], [null, null]);
  });

  test("read the package version in the design system repository", () => {
    assert.equal(declaredVersion({ name: "@fradelli/ui", version: "0.10.0" }), "0.10.0");
  });
});

test("the brand files of this repository match their profiles", () => {
  assert.deepEqual(checkProfiles(playbookRoot, ["design-system", "kaizen", "suna", "playbook", "portfolio"]), []);
  const { projects } = buildRoadmapData(playbookRoot);
  assert.ok(projects.every((project) => project.profile?.summary && project.profile.designSystem));
  // The images stay binary for Git on every system.
  assert.match(execFileSync("git", ["check-attr", "binary", "--", "brands/suna/x.png"], { cwd: playbookRoot, encoding: "utf8" }), /binary: set/);
});
