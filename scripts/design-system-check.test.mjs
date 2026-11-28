import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";

import {
  compareFallbacks,
  isOlder,
  parseFallbacks,
  parsePinnedTag,
  parseTokens,
  report,
  resolveToken,
  tokensUrl,
} from "./design-system-check.mjs";

const playbookRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const tokenFile = `:root {
  --fd-primitive-color-neutral-950: #0b0b0c;
  --fd-primitive-color-yellow-solid: #f2cf63;
  --fd-primitive-color-neutral-700: #2b2b30;
  --fd-primitive-space-2: 8px;
  --fd-primitive-font-family-sans: var(--font-ibm-plex-sans, Inter), system-ui;
  --fd-color-background: var(--fd-primitive-color-neutral-950);
  --fd-color-primary: var(--fd-primitive-color-yellow-solid);
  --fd-color-border: var(--fd-primitive-color-neutral-700);
  --fd-space-2: var(--fd-primitive-space-2);
  --fd-font-family-sans: var(--fd-primitive-font-family-sans);
  --fd-surface-hover-border: color-mix(in srgb, var(--fd-color-primary) 45%, var(--fd-color-border));
}`;

describe("parsePinnedTag", () => {
  test("reads the one pinned tag", () => {
    const html = `<link rel="stylesheet" href="${tokensUrl("v0.7.0")}" />`;
    assert.equal(parsePinnedTag(html), "v0.7.0");
  });

  test("rejects zero or several token links", () => {
    assert.throws(() => parsePinnedTag("<html></html>"), /exactly once; found 0/);
    assert.throws(() => parsePinnedTag(`${tokensUrl("v0.6.0")} ${tokensUrl("v0.7.0")}`), /found 2/);
  });
});

describe("tokens", () => {
  test("resolves references to their final value", () => {
    const tokens = parseTokens(tokenFile);
    assert.equal(resolveToken("--fd-color-background", tokens), "#0b0b0c");
    assert.equal(resolveToken("--fd-surface-hover-border", tokens), "color-mix(in srgb, #f2cf63 45%, #2b2b30)");
    assert.equal(resolveToken("--fd-font-family-sans", tokens), "var(--font-ibm-plex-sans, Inter), system-ui");
    assert.equal(resolveToken("--fd-missing", tokens), undefined);
  });
});

describe("compareFallbacks", () => {
  const tokens = parseTokens(tokenFile);

  test("reads fallbacks with nested parentheses", () => {
    const css = ":root { --a: var(--fd-color-background, #0b0b0c); --b: var(--fd-surface-hover-border, color-mix(in srgb, #f2cf63 45%, #2b2b30)); }";
    assert.deepEqual(parseFallbacks(css), [
      { name: "--fd-color-background", fallback: "#0b0b0c" },
      { name: "--fd-surface-hover-border", fallback: "color-mix(in srgb, #f2cf63 45%, #2b2b30)" },
    ]);
  });

  test("passes when every fallback matches, ignoring case and spaces", () => {
    const css = "--a: var(--fd-color-background, #0B0B0C); --b: var(--fd-space-2, 8px); --c: var(--fd-surface-hover-border, color-mix(in srgb,#f2cf63 45%,#2b2b30));";
    assert.deepEqual(compareFallbacks(parseFallbacks(css), tokens), { differ: [], missing: [], skipped: [] });
  });

  test("lists a fallback that differs, a token that is gone, and one it can't compare", () => {
    const css = "--a: var(--fd-color-primary, #ffcc00); --b: var(--fd-color-gone, red); --c: var(--fd-font-family-sans, system-ui);";
    const result = compareFallbacks(parseFallbacks(css), tokens);
    assert.deepEqual(result.differ, [{ name: "--fd-color-primary", fallback: "#ffcc00", expected: "#f2cf63" }]);
    assert.deepEqual(result.missing, [{ name: "--fd-color-gone", fallback: "red" }]);
    assert.deepEqual(result.skipped, [{ name: "--fd-font-family-sans", fallback: "system-ui" }]);
  });
});

describe("report", () => {
  const empty = { differ: [], missing: [], skipped: [] };

  test("compares release tags by their numbers", () => {
    assert.equal(isOlder("v0.7.0", "v0.10.0"), true);
    assert.equal(isOlder("v0.7.0", "v0.7.0"), false);
    assert.equal(isOlder("v1.0.0", "v0.9.9"), false);
  });

  test("is in sync on the latest tag with matching fallbacks", () => {
    const result = report({ pinned: "v0.7.0", latest: "v0.7.0", comparison: empty });
    assert.equal(result.inSync, true);
  });

  test("names both versions when the pinned tag is behind", () => {
    const result = report({ pinned: "v0.7.0", latest: "v0.8.0", comparison: empty });
    assert.equal(result.inSync, false);
    assert.match(result.text, /pins `v0.7.0`.*latest design system release is `v0.8.0`/);
  });

  test("lists each fallback that differs", () => {
    const comparison = { ...empty, differ: [{ name: "--fd-color-primary", fallback: "#ffcc00", expected: "#f2cf63" }] };
    const result = report({ pinned: "v0.7.0", latest: "v0.7.0", comparison });
    assert.equal(result.inSync, false);
    assert.match(result.text, /`--fd-color-primary`: fallback `#ffcc00`, token `#f2cf63`/);
  });
});

describe("this repository", () => {
  test("pins one tag and keeps every hex color inside a token fallback", () => {
    const html = readFileSync(resolve(playbookRoot, "viewer/index.html"), "utf8");
    const css = readFileSync(resolve(playbookRoot, "viewer/styles.css"), "utf8");
    assert.match(parsePinnedTag(html), /^v\d+\.\d+\.\d+$/);
    const outside = css
      .split("\n")
      .filter((line) => /#[0-9a-fA-F]{3,8}\b/.test(line) && !/var\(--fd-[a-z0-9-]+,/.test(line));
    assert.deepEqual(outside, []);
  });
});
