import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";

import { checkSource, contrastRatio, pageScript, readElements, readTexts } from "./interface-check.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "interface-check.mjs");
const rules = (source, path = "screen.tsx") => checkSource(source, path).map((item) => item.rule);

// One planted error and its corrected form for each rule.
const CASES = [
  ["color-literal", `<Card style={{ color: "#ff0000" }} />`, `<Card style={{ color: "var(--color-danger)" }} />`],
  ["color-literal", `<Card style={{ color: "rgb(255 0 0)" }} />`, `<a href="#add">Add</a>`],
  ["color-palette", `<Card className="p-2 hover:bg-red-500" />`, `<Card className="p-2 hover:bg-danger" />`],
  ["text-size", `<p className="text-[13px]">{name}</p>`, `<p className="text-xs">{name}</p>`],
  ["zoom-blocked", `export const viewport = { maximumScale: 1 };`, `export const viewport = { maximumScale: 10 };`],
  ["control-name", `<Button size="icon"><Plus aria-hidden /></Button>`, `<Button size="icon" aria-label={t("add")}><Plus aria-hidden /></Button>`],
  ["control-name", `<button onClick={() => close()}><X /></button>`, `<button onClick={() => close()}><X /><span className="sr-only">Close</span></button>`],
  ["image-text", `<img src="/plan.png" />`, `<img src="/plan.png" alt="" />`],
  ["click-target", `<div onClick={() => open(id)}>{name}</div>`, `<button onClick={() => open(id)}>{name}</button>`],
  ["tab-order", `<section tabIndex={2}>{name}</section>`, `<section tabIndex={-1}>{name}</section>`],
  ["focus-hidden", `<input className="outline-none" />`, `<input className="outline-none focus-visible:ring-2" />`],
  ["motion", `<Dot className="animate-pulse" />`, `<Dot className="animate-pulse motion-reduce:animate-none" />`],
];

describe("source check", () => {
  for (const [rule, wrong, right] of CASES) {
    test(`${rule} reports ${wrong}`, () => assert.deepEqual(rules(wrong), [rule]));
    test(`${rule} accepts ${right}`, () => assert.deepEqual(rules(right), []));
  }

  test("reads colors in a style sheet and ignores comments", () => {
    assert.deepEqual(rules("/* #ff0000 */\n.a { color: #00ff00; }", "a.css"), ["color-literal"]);
    assert.deepEqual(rules("// see #ffaa00\n{/* <img /> */}"), []);
  });

  test("gives the line of the problem after a multiline comment", () => {
    assert.equal(checkSource('/*\n\n*/\n<img src="a" />', "a.tsx")[0].line, 4);
  });

  test("puts blockers first", () => {
    const found = checkSource('<p className="text-[13px]">a</p>\n<div onClick={open}>b</div>', "a.tsx");
    assert.deepEqual(found.map((item) => item.severity), ["blocker", "major"]);
  });

  test("does not guess the name of a control that receives props", () => {
    assert.deepEqual(rules(`<Button size="icon" {...props}><X /></Button>`), []);
    assert.deepEqual(rules(`<Button size="icon" render={<Link aria-label={name} />}><X /></Button>`), []);
  });

  test("reads arrows, nested elements, and type arguments", () => {
    const elements = readElements("const a = useState<Item>(b); <A on={() => { if (x > 1) y(); }}><A /><B /></A>");
    assert.deepEqual(elements.map((element) => [element.name, element.content]), [["A", "<A /><B />"], ["A", ""], ["B", ""]]);
  });
});

describe("screen texts", () => {
  test("lists message keys with their values, and reports a missing one", () => {
    const texts = readTexts('const t = useTranslations("plans");\n<h1>{t("title")}</h1>\n<p>{t("empty")}</p>', { en: { plans: { title: "Plans" } } });
    assert.deepEqual(texts, [
      { line: 2, key: "plans.title", dynamic: false, values: { en: "Plans" } },
      { line: 3, key: "plans.empty", dynamic: false, values: { en: undefined } },
    ]);
  });

  test("lists text written in the code", () => {
    const texts = readTexts('<Field label="Name">\n  <p>Save your plan</p>\n</Field>');
    assert.deepEqual(texts.map((item) => [item.line, item.literal]), [[1, "Name"], [2, "Save your plan"]]);
  });
});

describe("page check", () => {
  test("computes the WCAG contrast", () => {
    assert.equal(contrastRatio([0, 0, 0], [255, 255, 255]), 21);
    assert.equal(contrastRatio([119, 119, 119], [255, 255, 255]).toFixed(2), "4.48");
  });

  test("prints code that a browser can parse", () => assert.doesNotThrow(() => new Function(`return ${pageScript()}`)));
});

describe("command", () => {
  let root;
  const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
  const git = (...args) => {
    const result = spawnSync("git", ["-C", root, "-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  };
  before(() => {
    root = mkdtempSync(join(tmpdir(), "interface-check-"));
    mkdirSync(join(root, "src"));
    writeFileSync(join(root, "src", "old.tsx"), '<img src="old" />');
    writeFileSync(join(root, "src", "old.test.tsx"), '<img src="test" />');
    writeFileSync(join(root, "src", "brand.generated.css"), "a { color: #ff0000 }");
    git("init", "-q", "-b", "main");
    git("add", ".");
    git("commit", "-q", "-m", "base");
    writeFileSync(join(root, "src", "new.tsx"), '<img src="new" />');
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  test("reads the source folder without tests and generated files", () => {
    const result = run("--repo", root);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /src\/old\.tsx:1/);
    assert.match(result.stdout, /read 2 file\(s\) and found 2 candidate/);
  });

  test("reads only the changed files with a base", () => {
    const result = run("--repo", root, "--base", "main");
    assert.match(result.stdout, /src\/new\.tsx:1/);
    assert.doesNotMatch(result.stdout, /old\.tsx/);
  });

  test("fails when nothing was checked", () => {
    for (const args of [[], ["--repo", root, "src/missing"], ["--repo", root, "--base", "main", "src/old.tsx"], ["--repo", root, "--base", "missing"], ["--repo", root, "--wrong"]]) {
      const result = run(...args);
      assert.equal(result.status, 2, args.join(" "));
      assert.match(result.stderr, /could not run/);
    }
  });
});
