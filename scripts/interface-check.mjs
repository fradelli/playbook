// Finds interface problems that a script can decide, before the review of docs/agents/workflows/review-interface.md.
// Reads .tsx, .jsx, and .css files as text. Uses no network and writes nothing. A finding is a candidate for the
// reviewer, not a gate: the exit code is 0 with findings, and 2 when the check could not run.
// Usage: node scripts/interface-check.mjs --repo <repository root> [--base <ref>] [path ...]   findings
//        node scripts/interface-check.mjs --repo <repository root> --texts [path ...]          screen texts
//        node scripts/interface-check.mjs --page-script                                        code to run in the open page
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const INTERFACE_FILE = /\.(tsx|jsx|css)$/;
const SKIPPED_FILE = /\.(test|spec|stories|e2e|generated)\.\w+$/;
const SKIPPED_FOLDERS = new Set(["node_modules", ".git", ".next", "dist", "build", "generated", "coverage", "storybook-static"]);
const PALETTE = "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone";

const LINE_RULES = [
  { id: "color-literal", severity: "major", message: "color outside the design system tokens", pattern: /(?<![&\w])#(?:[0-9a-f]{8}|[0-9a-f]{6}|(?=\d*[a-f])[0-9a-f]{3,4})(?![\w-])/gi, skip: /(?:href=["'{`]*|url\(["']?)$/ },
  { id: "color-literal", severity: "major", message: "color outside the design system tokens", pattern: /\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\(\s*[\d.]+[^)]*\)?/gi },
  { id: "color-palette", severity: "major", message: "color of the Tailwind palette instead of a design system token", pattern: new RegExp(`(?<![\\w-])(?:bg|text|border|ring|outline|fill|stroke|from|via|to|shadow|decoration|accent|caret|divide|placeholder)-(?:[xytrblse]-)?(?:${PALETTE})-\\d{2,3}(?![\\w-])`, "g") },
  { id: "text-size", severity: "major", message: "text size outside the type scale", pattern: /(?<![\w-])text-\[\d[\w.]*\]/g },
  { id: "zoom-blocked", severity: "blocker", message: "the page blocks zoom", pattern: /\buserScalable\s*:\s*false\b|\bmaximumScale\s*:\s*1(?![\d.])|user-scalable\s*=\s*(?:no|0)\b|maximum-scale\s*=\s*1(?![\d.])/gi },
];

const lineAt = (text, index) => text.slice(0, index).split("\n").length;
const finding = (rule, line, evidence) => ({ rule: rule.id, severity: rule.severity, message: rule.message, line, evidence: evidence.replace(/\s+/g, " ").trim().slice(0, 100) });

/** Blanks comments and keeps every line and column in place. */
export function withoutComments(text) {
  const blank = (match) => match.replace(/[^\n]/g, " ");
  return text.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/^[ \t]*\/\/.*$/gm, blank);
}

function readAttributes(source, start) {
  const attributes = new Map();
  let index = start;
  const block = (open) => {
    let depth = 0;
    let quote = "";
    for (; index < source.length; index += 1) {
      const char = source[index];
      if (quote) {
        if (char === "\\") index += 1;
        else if (char === quote) quote = "";
      } else if (char === '"' || char === "'" || char === "`") quote = char;
      else if (char === open) depth += 1;
      else if (char === "}") {
        depth -= 1;
        if (depth === 0) return (index += 1);
      }
    }
    return index;
  };
  while (index < source.length) {
    const char = source[index];
    if (char === ">") return { attributes, end: index + 1, selfClosing: source[index - 1] === "/" };
    if (char === "{") {
      const from = index;
      block("{");
      attributes.set("...", source.slice(from, index));
      continue;
    }
    const name = source.slice(index).match(/^[A-Za-z_][\w:.-]*/)?.[0];
    if (!name) {
      index += 1;
      continue;
    }
    index += name.length;
    const equals = source.slice(index).match(/^\s*=\s*/)?.[0];
    if (!equals) {
      attributes.set(name, "true");
      continue;
    }
    index += equals.length;
    const from = index;
    if (source[index] === "{") block("{");
    else {
      const close = source.indexOf(source[index], index + 1);
      index = close === -1 ? source.length : close + 1;
    }
    attributes.set(name, source.slice(from, index));
  }
  return null;
}

/** Reads the JSX elements of a file: name, line, attributes, and the source between the tags. */
export function readElements(source) {
  const elements = [];
  for (const match of source.matchAll(/(?<![\w$.)\]])<([A-Za-z][\w.]*)(?=[\s/>])/g)) {
    const tag = readAttributes(source, match.index + match[0].length);
    if (!tag) continue;
    let content = "";
    if (!tag.selfClosing) {
      const same = new RegExp(`<(/?)${match[1].replaceAll(".", "\\.")}(?=[\\s/>])`, "g");
      same.lastIndex = tag.end;
      let depth = 1;
      for (let next = same.exec(source); next; next = same.exec(source)) {
        if (next[1]) depth -= 1;
        else if (!readAttributes(source, same.lastIndex)?.selfClosing) depth += 1;
        if (depth === 0) {
          content = source.slice(tag.end, next.index);
          break;
        }
      }
    }
    elements.push({ name: match[1], line: lineAt(source, match.index), attributes: tag.attributes, content, source: source.slice(match.index, tag.end) });
  }
  return elements;
}

function textOf(content) {
  let text = "";
  let index = 0;
  while (index < content.length) {
    const tag = content.slice(index).match(/^<\/?[A-Za-z][\w.]*|^<\/?>/)?.[0];
    if (!tag) {
      text += content[index];
      index += 1;
      continue;
    }
    index = tag.endsWith(">") ? index + tag.length : (readAttributes(content, index + tag.length)?.end ?? content.length);
  }
  return text;
}

const ELEMENT_RULES = [
  {
    id: "control-name", severity: "blocker", message: "control without an accessible name",
    test: ({ name, attributes, content }) => {
      const iconOnly = /^["'{\s]*icon/.test(attributes.get("size") ?? "");
      if (!["button", "a"].includes(name) && !iconOnly) return false;
      if (["...", "aria-label", "aria-labelledby", "title", "children"].some((key) => attributes.has(key))) return false;
      if ([...attributes.values()].some((value) => /aria-label|\bt\(/.test(value))) return false;
      return !/[\p{L}\p{N}{]/u.test(textOf(content)) && !/\b(?:alt|aria-label)=(?!["']["'])/.test(content);
    },
  },
  { id: "image-text", severity: "major", message: "image without `alt`; use an empty one for decoration", test: ({ name, attributes }) => ["img", "Image"].includes(name) && !attributes.has("alt") && !attributes.has("...") },
  { id: "click-target", severity: "blocker", message: "click on an element that the keyboard cannot reach", test: ({ name, attributes }) => /^(?:div|span|li|p|section|article|tr|td)$/.test(name) && attributes.has("onClick") && !(attributes.has("role") && attributes.has("tabIndex")) },
  { id: "tab-order", severity: "major", message: "positive `tabIndex` changes the keyboard order", test: ({ attributes }) => /^["'{\s]*[1-9]/.test(attributes.get("tabIndex") ?? "") },
  { id: "focus-hidden", severity: "major", message: "focus outline removed without a replacement", test: ({ attributes }) => { const value = attributes.get("className") ?? ""; return /(?<![\w:-])(?:focus:|focus-visible:)?outline-(?:none|hidden)(?![\w-])/.test(value) && !/focus(?:-visible|-within)?:(?!outline-(?:none|hidden))/.test(value); } },
  { id: "motion", severity: "minor", message: "repeated animation without a reduced motion rule", test: ({ attributes }) => { const value = attributes.get("className") ?? ""; return /(?<![\w-])animate-(?:spin|pulse|bounce|ping|\[)/.test(value) && !/motion-(?:reduce|safe):/.test(value); } },
];

export function checkSource(text, path) {
  const source = withoutComments(text);
  const found = [];
  for (const rule of LINE_RULES) {
    source.split("\n").forEach((line, index) => {
      for (const match of line.matchAll(rule.pattern)) {
        if (!rule.skip?.test(line.slice(0, match.index))) found.push(finding(rule, index + 1, match[0]));
      }
    });
  }
  if (!path.endsWith(".css")) {
    for (const element of readElements(source)) {
      for (const rule of ELEMENT_RULES) if (rule.test(element)) found.push(finding(rule, element.line, element.source));
    }
  }
  const order = ["blocker", "major", "minor"];
  return found.map((item) => ({ path, ...item })).sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity) || a.line - b.line);
}

/** Lists the texts a file shows: message keys with their values, and text written in the code. */
export function readTexts(text, messages = {}) {
  const source = withoutComments(text);
  const texts = [];
  const languages = Object.keys(messages);
  for (const [, variable, , namespace = ""] of source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*(?:await\s+)?(?:useTranslations|getTranslations)\(\s*(?:(["'])([\w.-]*)\2)?/g)) {
    for (const call of source.matchAll(new RegExp(`(?<![\\w.])${variable}(?:\\.(?:rich|markup|raw))?\\(\\s*(["'\`])([^"'\`]+)\\1`, "g"))) {
      const key = [namespace, call[2]].filter(Boolean).join(".");
      const values = Object.fromEntries(languages.map((language) => [language, key.split(".").reduce((node, part) => node?.[part], messages[language])]));
      texts.push({ line: lineAt(source, call.index), key, dynamic: key.includes("${"), values });
    }
  }
  const literal = (index, value) => {
    if (/\p{L}{2}/u.test(value)) texts.push({ line: lineAt(source, index), literal: value.replace(/\s+/g, " ").trim() });
  };
  for (const match of source.matchAll(/(?<=[\w"'}/]>)([^<>{}=;()]+)(?=<\/|<[A-Za-z]|\{)/g)) literal(match.index + match[1].search(/\S|$/), match[1]);
  for (const match of source.matchAll(/\b(?:aria-label|placeholder|title|alt|label)=(["'])([^"']+)\1/g)) literal(match.index, match[2]);
  const seen = new Set();
  return texts
    .filter((item) => !seen.has(JSON.stringify(item)) && seen.add(JSON.stringify(item)))
    .sort((a, b) => a.line - b.line);
}

/** WCAG contrast ratio of two opaque colors, each as [red, green, blue] from 0 to 255. */
export function contrastRatio(first, second) {
  const luminance = (color) => {
    const [red, green, blue] = color.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

// Runs inside the browser page, so it can use only the page and contrastRatio.
function inspectPage(contrast) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const read = (color) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    return { rgb: [red, green, blue], alpha: alpha / 255 };
  };
  const over = (top, bottom, alpha) => top.map((channel, index) => channel * alpha + bottom[index] * (1 - alpha));
  const label = (element) => {
    const text = (element.getAttribute("aria-label") || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40);
    return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ""} "${text}"`;
  };
  const shown = (element) => {
    const box = element.getBoundingClientRect();
    return box.width > 1 && box.height > 1 && element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const chain = (element) => {
    const parents = [];
    for (let node = element; node; node = node.parentElement) parents.push(node);
    return parents;
  };
  const result = {
    width: innerWidth,
    rootFontSize: getComputedStyle(document.documentElement).fontSize,
    sidewaysScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth ? document.documentElement.scrollWidth : 0,
    lowContrast: [], contrastToCheckByEye: [], cutText: [], fixedText: [], smallTargets: [], unnamedControls: [],
  };

  const texts = [...document.body.querySelectorAll("*")].filter((element) => shown(element) && !element.closest("svg, script, style, noscript") && [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.data.trim()));

  // A text that keeps its size when the root font doubles ignores the font size that the person chose.
  const root = document.documentElement;
  const previous = root.style.fontSize;
  const sizes = texts.map((element) => getComputedStyle(element).fontSize);
  root.style.fontSize = `${Number.parseFloat(result.rootFontSize) * 2}px`;
  texts.forEach((element, index) => {
    if (getComputedStyle(element).fontSize === sizes[index]) result.fixedText.push(label(element));
  });
  root.style.fontSize = previous;

  for (const element of texts) {
    const style = getComputedStyle(element);
    if ((style.overflowX !== "visible" && element.scrollWidth > element.clientWidth + 1) || (style.overflowY === "hidden" && element.scrollHeight > element.clientHeight + 1)) result.cutText.push(label(element));
    if (element.closest("[aria-hidden=true], :disabled, [aria-disabled=true]")) continue;

    const parents = chain(element);
    const layers = [];
    let unknown = false;
    for (const parent of parents) {
      const parentStyle = getComputedStyle(parent);
      if (parentStyle.backgroundImage !== "none") unknown = true;
      const color = read(parentStyle.backgroundColor);
      if (color.alpha > 0) layers.push(color);
      if (unknown || color.alpha === 1) break;
    }
    if (unknown) {
      result.contrastToCheckByEye.push(label(element));
      continue;
    }
    const scheme = getComputedStyle(document.documentElement).colorScheme;
    const canvasColor = read("Canvas").rgb;
    const background = layers.reduceRight((below, layer) => over(layer.rgb, below, layer.alpha), scheme.includes("dark") && !scheme.includes("light") ? [18, 18, 18] : canvasColor);
    const color = read(style.color);
    const opacity = parents.reduce((total, parent) => total * Number(getComputedStyle(parent).opacity), color.alpha);
    const ratio = contrast(over(color.rgb, background, opacity), background);
    const size = Number.parseFloat(style.fontSize);
    const needed = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < needed) result.lowContrast.push(`${label(element)} ${ratio.toFixed(2)}:1, needs ${needed}:1`);
  }

  for (const control of document.body.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=checkbox], [role=switch], [role=tab], [role=menuitem]")) {
    if (!shown(control)) continue;
    const labelled = (control.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join("");
    const image = [...control.querySelectorAll("img[alt], [aria-label], svg title")].map((node) => node.getAttribute("alt") || node.getAttribute("aria-label") || node.textContent).join("");
    const inner = ["SELECT", "TEXTAREA", "INPUT"].includes(control.tagName) ? (/^(?:submit|button|reset)$/.test(control.type) ? control.value : "") : control.textContent;
    const name = [labelled, control.getAttribute("aria-label"), [...(control.labels ?? [])].map((node) => node.textContent).join(""), inner, image, control.title].some((value) => value?.trim());
    if (!name) result.unnamedControls.push(control.outerHTML.slice(0, 100));
    const box = control.getBoundingClientRect();
    const inline = control.tagName === "A" && getComputedStyle(control).display === "inline";
    // A pseudo-element can stretch the target over a whole card.
    const stretched = ["::before", "::after"].some((pseudo) => {
      const style = getComputedStyle(control, pseudo);
      return style.content !== "none" && style.position === "absolute" && Number.parseFloat(style.width) >= 24 && Number.parseFloat(style.height) >= 24;
    });
    if (!inline && !stretched && (box.width < 24 || box.height < 24)) result.smallTargets.push(`${label(control)} ${Math.round(box.width)}x${Math.round(box.height)}`);
  }
  return result;
}

export const pageScript = () => `(() => {\n${contrastRatio}\n${inspectPage}\nreturn inspectPage(contrastRatio);\n})()`;

function filesIn(path) {
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() && SKIPPED_FOLDERS.has(entry.name) ? [] : filesIn(join(path, entry.name))));
}

function selectFiles(root, base, paths) {
  const targets = (paths.length > 0 ? paths : ["src"]).map((path) => resolve(root, path));
  for (const target of targets) if (!existsSync(target)) throw new Error(`${relative(root, target)}: not found`);
  const isInterface = (path) => INTERFACE_FILE.test(path) && !SKIPPED_FILE.test(path);
  if (!base) return targets.flatMap(filesIn).filter(isInterface);
  const git = (...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const mergeBase = git("merge-base", "--end-of-options", base, "HEAD").trim();
  const names = [...git("diff", "--name-only", "--relative", "--diff-filter=d", "-z", mergeBase).split("\0"), ...git("ls-files", "--others", "--exclude-standard", "-z").split("\0")];
  return [...new Set(names.filter(Boolean))].map((name) => resolve(root, name)).filter((path) => isInterface(path) && targets.some((target) => path === target || path.startsWith(target + sep)));
}

function readMessages(root) {
  const folder = join(root, "messages");
  if (!existsSync(folder)) return {};
  return Object.fromEntries(readdirSync(folder).filter((name) => name.endsWith(".json")).map((name) => [name.replace(/\.json$/, ""), JSON.parse(readFileSync(join(folder, name), "utf8"))]));
}

function readOptions(args) {
  const options = { paths: [] };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--texts" || arg === "--page-script") options[arg === "--texts" ? "texts" : "page"] = true;
    else if (arg === "--repo" || arg === "--base") {
      const value = args[(index += 1)];
      if (!value || value.startsWith("--")) throw new Error(`${arg} needs a value`);
      options[arg.slice(2)] = value;
    } else if (arg.startsWith("--")) throw new Error(`unknown option ${arg}`);
    else options.paths.push(arg);
  }
  if (!options.page && !options.repo) throw new Error("--repo <repository root> is required");
  return options;
}

function run(args) {
  const options = readOptions(args);
  if (options.page) return console.log(pageScript());
  const root = resolve(options.repo);
  const files = selectFiles(root, options.base, options.paths);
  if (files.length === 0) throw new Error("no interface file in the selected scope; nothing was checked");
  const name = (path) => relative(root, path).replaceAll("\\", "/");

  if (options.texts) {
    const messages = readMessages(root);
    for (const file of files) {
      for (const item of readTexts(readFileSync(file, "utf8"), messages)) {
        const values = item.dynamic ? "(key built at run time)" : Object.entries(item.values ?? {}).map(([language, value]) => `${language}: ${value === undefined ? "MISSING" : JSON.stringify(value)}`).join(" | ");
        console.log(`${name(file)}:${item.line}  ${item.key ? `${item.key}  ${values}` : `in the code: ${JSON.stringify(item.literal)}`}`);
      }
    }
    return undefined;
  }
  const findings = files.flatMap((file) => checkSource(readFileSync(file, "utf8"), name(file)));
  for (const { severity, rule, path, line, message, evidence } of findings) console.log(`${severity}  ${rule}  ${path}:${line}  ${message}: ${evidence}`);
  console.log(`interface-check read ${files.length} file(s) and found ${findings.length} candidate(s).`);
  return undefined;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    run(process.argv.slice(2));
  } catch (error) {
    console.error(`interface-check could not run: ${error.message}`);
    process.exitCode = 2;
  }
}
