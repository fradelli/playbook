import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, describe, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

import { checkSource, contrastRatio, pageScript, readElements, readTexts, visibleColors } from "./interface-check.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "interface-check.mjs");
const rules = (source, path = "screen.tsx") => checkSource(source, path).map((item) => item.rule);

const BROWSER = [
  process.env.INTERFACE_CHECK_BROWSER,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((path) => path && existsSync(path));

// Each id names its planted problem. The elements that start with "ok" are the corrected forms.
const PAGE = `<!doctype html><html lang="en"><title>Page</title><style>
body { margin: 0; background: #fff; color: #222; font: 1rem sans-serif } button { font-size: 1rem; min-width: 30px; min-height: 30px }
#ok-moving { transition: all 1s } #ok-card { position: relative; display: block; width: 18px; height: 18px } #ok-card::after { content: ""; position: absolute; inset: -20px }
</style><body>
<p id="ok-text">Good text</p><p id="pale" style="color:#999">Pale text</p><p id="faded" style="color:#fff;background:#000;opacity:.5">Faded box</p>
<p id="gradient" style="background:linear-gradient(red,blue)">Gradient</p>
<p id="cut" style="width:60px;overflow:hidden;white-space:nowrap">A long text that is cut</p>
<div style="width:60px;overflow:hidden;white-space:nowrap"><span id="cut-by-parent">A long text that is cut</span></div>
<div style="width:300px;overflow:hidden;text-align:right"><button id="ok-hidden-text">Delete<span style="position:absolute;width:1px;height:1px;overflow:hidden;white-space:nowrap"> the plan with a very long name</span></button></div>
<p id="fixed" style="font-size:16px">Fixed size</p><button id="ok-moving">Grows</button>
<div id="area" style="width:200px;overflow-y:auto"><div style="width:600px;height:9px"></div></div><div style="width:3000px;height:4px"></div>
<button id="small" style="min-width:0;min-height:0;width:16px;height:16px;padding:0;font-size:.5rem">x</button><a id="ok-card" href="/x">Card</a>
<button id="unnamed"><svg width="9" height="9"></svg></button><button id="icon-text"><span aria-hidden="true">×</span></button><button id="ok-named" aria-label="Close"><svg width="9" height="9"></svg></button>
<pre id="result" hidden></pre><script>document.getElementById("result").textContent = encodeURIComponent(JSON.stringify(SCRIPT));</script></body></html>`;

// One planted error and its corrected form for each rule.
const CASES = [
  ["color-literal", `<Card style={{ color: "#ff0000" }} />`, `<Card style={{ color: "var(--color-danger)" }} />`],
  ["color-literal", `<Card style={{ color: "rgb(255 0 0)" }} />`, `<a href="#add">Add</a>`],
  ["color-palette", `<Card className="p-2 hover:bg-red-500" />`, `<Card className="p-2 hover:bg-danger" />`],
  ["text-size", `<p className="text-[13px]">{name}</p>`, `<p className="text-xs">{name}</p>`],
  ["text-size", `<p className="text-[length:13px]">{name}</p>`, `<p className="text-[color:var(--x)]">{name}</p>`],
  ["zoom-blocked", `export const viewport = { "maximumScale": 1.0 };`, `export const viewport = { maximumScale: 1.5 };`],
  ["control-name", `<button onClick={() => toast(t("saved"))}><X /></button>`, `<button {...named(t("close"))}><X /></button>`],
  ["focus-hidden", `const base = "outline-none";`, `const base = "outline-none focus-visible:ring-2";`],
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

  test("reads font sizes in a style sheet and ignores ids", () => {
    assert.deepEqual(rules("#feed .a {\n  font-size: 11px;\n}", "a.css"), ["text-size"]);
    assert.deepEqual(rules('router.push("#add")'), []);
  });

  test("reads colors with only digits, and colors in a value of several lines", () => {
    assert.deepEqual(rules('<Card style={{ color: "#333" }} />'), ["color-literal"]);
    assert.deepEqual(rules(".a {\n  box-shadow:\n    0 0 1px #fff,\n    0 0 2px #000a;\n}", "a.css"), ["color-literal", "color-literal"]);
  });

  test("reads a class list split into several strings as one", () => {
    for (const list of ['cva(["outline-none", "focus-visible:ring-2"])', 'cn("outline-none", "focus-visible:ring-2")', '"outline-none " + "focus-visible:ring-2"']) assert.deepEqual(rules(`const base = ${list};`), [], list);
    assert.deepEqual(rules('const base = cn("outline-none", "p-2");'), ["focus-hidden"]);
  });

  test("reads the class names of a .styles.ts file", () => assert.deepEqual(rules('export const styles = { icon: "animate-spin" };', "a.styles.ts"), ["motion"]));

  test("keeps the code after a comment mark inside a string", () => {
    assert.deepEqual(rules('<input accept="image/*" />\n<img src="a" />\n{/* footer */}'), ["image-text"]);
  });

  test("reads an element with an apostrophe in a comment or in a text", () => {
    assert.deepEqual(rules("<div onClick={() => {\n  open(); // don't wait\n}}>a</div>"), ["click-target"]);
    assert.deepEqual(rules("<div onClick={() => show(<p>don't</p>)}>a</div>"), ["click-target"]);
  });

  test("reports an element that it cannot read", () => assert.deepEqual(rules("<div onClick={() => {"), ["not-read"]));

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
      { line: 2, key: "plans.title", values: { en: "Plans" } },
      { line: 3, key: "plans.empty", values: { en: undefined } },
    ]);
  });

  test("binds each call to the translator of its component", () => {
    const texts = readTexts('function A() { const t = useTranslations("a"); return t("x"); }\nasync function B() { const t = await getTranslations({ locale, namespace: "b" }); return t("y"); }');
    assert.deepEqual(texts.map((item) => item.key), ["a.x", "b.y"]);
  });

  test("lists both keys of a condition, and the calls it cannot resolve", () => {
    const texts = readTexts('const t = useTranslations("a");\nt(busy ? "saving" : "save");\nt(key);\nt(`day.${name}`);');
    assert.deepEqual(texts.map((item) => item.key ?? item.unresolved), ["a.saving", "a.save", "t(key)", "t(`day.${name}`)"]);
    assert.deepEqual(readTexts('function A({ t }) { return t("x"); }').map((item) => item.unresolved), ['t("x")']);
  });

  test("lists the calls of a translator that has another name", () => {
    assert.deepEqual(readTexts('const a = <Host say={t} />;\nfunction Host({ say }) { return say("x"); }').map((item) => item.unresolved), ['say("x")']);
  });

  test("lists text with punctuation or in braces", () => {
    assert.deepEqual(readTexts('<p>Hello (now)</p>\n<p>{"In braces"}</p>\n<Field label={"Save me"} />\n<p>Weight (kg) <b>now</b></p>').map((item) => item.literal), ["Hello (now)", "In braces", "Save me", "Weight (kg)", "now"]);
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

  test("fades the text and its background together", () => {
    const [front, back] = visibleColors({ rgb: [255, 255, 255], alpha: 1 }, [{ rgb: [0, 0, 0], alpha: 1, opacity: 0.5 }], [255, 255, 255]);
    assert.deepEqual([front, back], [[255, 255, 255], [127.5, 127.5, 127.5]]);
  });

  test("finds the planted problems in a real page", { skip: !BROWSER && "no Chromium browser; set INTERFACE_CHECK_BROWSER" }, () => {
    const folder = mkdtempSync(join(tmpdir(), "interface-page-"));
    try {
      const file = join(folder, "page.html");
      writeFileSync(file, PAGE.replace("SCRIPT", () => pageScript()));
      const result = spawnSync(BROWSER, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", `--user-data-dir=${join(folder, "profile")}`, "--window-size=800,600", "--dump-dom", pathToFileURL(file).href], { encoding: "utf8", timeout: 50_000 });
      const output = result.stdout.match(/<pre id="result"[^>]*>([^<]*)<\/pre>/)?.[1];
      assert.ok(output, `the browser returned no result: ${result.error ?? result.stderr}`);
      const report = JSON.parse(decodeURIComponent(output));
      const ids = (key) => report[key].map((item) => item.match(/^\w+#([\w-]+)|id="([\w-]+)"/)).map((match) => match?.[1] ?? match?.[2]);
      assert.equal(report.sidewaysScroll > 0, true);
      assert.deepEqual(ids("sidewaysAreas"), ["area"]);
      assert.deepEqual(ids("lowContrast"), ["pale", "faded"]);
      assert.deepEqual(ids("contrastToCheckByEye"), ["gradient"]);
      assert.deepEqual(ids("cutText"), ["cut", "cut-by-parent"]);
      assert.deepEqual(ids("fixedText"), ["fixed"]);
      assert.deepEqual(ids("smallTargets"), ["small"]);
      assert.deepEqual(ids("unnamedControls"), ["unnamed", "icon-text"]);
    } finally {
      rmSync(folder, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    }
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

  test("reads the messages of the app, and says when there are none", () => {
    writeFileSync(join(root, "src", "text.tsx"), 'const t = useTranslations("a");\nt("b");');
    assert.match(run("--repo", root, "--texts", "src/text.tsx").stdout, /No messages folder found/);
    mkdirSync(join(root, "src", "i18n", "messages"), { recursive: true });
    writeFileSync(join(root, "src", "i18n", "messages", "en.json"), "{}");
    assert.match(run("--repo", root, "--texts", "src/text.tsx").stdout, /text\.tsx:2 {2}a\.b {2}en: MISSING/);
  });

  test("fails when nothing was checked", () => {
    for (const args of [[], ["--repo", root, "src/missing"], ["--repo", root, "--base", "main", "src/old.tsx"], ["--repo", root, "--base", "missing"], ["--repo", root, "--wrong"]]) {
      const result = run(...args);
      assert.equal(result.status, 2, args.join(" "));
      assert.match(result.stderr, /could not run/);
    }
  });
});
