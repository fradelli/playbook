// Finds interface problems that a script can decide, before the review of docs/agents/workflows/review-interface.md.
// Reads .tsx, .jsx, .css, and .styles.ts files as text. Uses no network and writes nothing. A finding is a candidate for the
// reviewer, not a gate: the exit code is 0 with findings, and 2 when the check could not run.
// Usage: node scripts/interface-check.mjs --repo <repository root> [--base <ref>] [path ...]   findings
//        node scripts/interface-check.mjs --repo <repository root> --texts [path ...]          screen texts
//        node scripts/interface-check.mjs --page-script                                        code to run in the open page
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const INTERFACE_FILE = /\.(?:tsx|jsx|css|styles\.ts)$/;
const SKIPPED_FILE = /\.(test|spec|stories|e2e|generated)\.\w+$/;
const SKIPPED_FOLDERS = new Set(["node_modules", ".git", ".next", "dist", "build", "generated", "coverage", "storybook-static"]);
const PALETTE = "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone";

const LINE_RULES = [
  { id: "color-literal", severity: "major", message: "color outside the design system tokens", pattern: /(?<![&\w])#(?:[0-9a-f]{8}|[0-9a-f]{6}|(?=\d*[a-f])[0-9a-f]{3,4})(?![\w-])|(?<=:\s*["']?)#\d{3,4}(?![\w-])/gi, skip: /(?:href=["'{`]*|url\(["']?|\b(?:push|replace)\(["'`]|\bhash:\s*["'`])$/, skipLine: /^[^:]*#[\w-]+[^:;]*\{\s*$/ },
  { id: "color-literal", severity: "major", message: "color outside the design system tokens", pattern: /\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\(\s*[\d.]+[^)]*\)?/gi },
  { id: "color-palette", severity: "major", message: "color of the Tailwind palette instead of a design system token", pattern: new RegExp(`(?<![\\w-])(?:bg|text|border|ring|outline|fill|stroke|from|via|to|shadow|decoration|accent|caret|divide|placeholder)-(?:[xytrblse]-)?(?:${PALETTE})-\\d{2,3}(?![\\w-])`, "g") },
  { id: "text-size", severity: "major", message: "text size outside the type scale", pattern: /(?<![\w-])text-\[(?:length:[^\]]+|\.?\d[\w.%]*|(?:clamp|calc|min|max)\([^\]]*)\]|\bfont-size\s*:\s*\.?\d[\w.%]*|\bfontSize\s*:\s*["']?\.?\d[\w.%]*/g },
  { id: "zoom-blocked", severity: "blocker", message: "the page blocks zoom", pattern: /\buserScalable["']?\s*:\s*false\b|\bmaximumScale["']?\s*:\s*1(?:\.0+)?(?![\d.])|user-scalable\s*=\s*(?:no|0)\b|maximum-scale\s*=\s*1(?:\.0+)?(?![\d.])/gi },
];

const lineAt = (text, index) => text.slice(0, index).split("\n").length;
const finding = (rule, line, evidence) => ({ rule: rule.id, severity: rule.severity, message: rule.message, line, evidence: evidence.replace(/\s+/g, " ").trim().slice(0, 100) });

const STRING = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/;
const blank = (text) => text.replace(/[^\n]/g, " ");

/** Blanks comments and keeps every line and column in place. A comment mark inside a string stays. */
export function withoutComments(text) {
  return text.replace(new RegExp(`(${STRING.source})|/\\*[\\s\\S]*?\\*/|(?<!:)//.*`, "g"), (match, string) => string ?? blank(match));
}

function readAttributes(source, start) {
  const attributes = new Map();
  let index = start;
  const string = new RegExp(STRING.source, "y");
  const block = (open) => {
    let depth = 0;
    for (; index < source.length; index += 1) {
      const char = source[index];
      string.lastIndex = index;
      const literal = /["'`]/.test(char) ? string.exec(source) : null;
      if (literal) index += literal[0].length - 1;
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
    if (!tag) {
      elements.push({ name: match[1], line: lineAt(source, match.index), unread: true, start: match.index, end: match.index, attributes: new Map(), content: "", source: source.slice(match.index, match.index + 100) });
      continue;
    }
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
    elements.push({ name: match[1], line: lineAt(source, match.index), start: match.index, end: tag.end, attributes: tag.attributes, content, source: source.slice(match.index, tag.end) });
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

const hidesFocus = (value) => /(?<![\w:-])(?:focus:|focus-visible:)?outline-(?:none|hidden)(?![\w-])/.test(value) && !/focus(?:-visible|-within)?:(?!outline-(?:none|hidden))/.test(value);
const repeats = (value) => /(?<![\w-])animate-(?:spin|pulse|bounce|ping|\[)/.test(value) && !/motion-(?:reduce|safe):/.test(value);
const CLASS_RULES = [
  { id: "focus-hidden", severity: "major", message: "focus outline removed without a replacement", test: hidesFocus },
  { id: "motion", severity: "minor", message: "repeated animation without a reduced motion rule", test: repeats },
];

const ELEMENT_RULES = [
  { id: "not-read", severity: "major", message: "the script could not read this element; check it by eye", test: ({ unread }) => unread },
  {
    id: "control-name", severity: "blocker", message: "control without an accessible name",
    test: ({ name, attributes, content }) => {
      const iconOnly = /^["'{\s]*icon/.test(attributes.get("size") ?? "");
      if (!["button", "a"].includes(name) && !iconOnly) return false;
      if (["...", "aria-label", "aria-labelledby", "title", "children"].some((key) => attributes.has(key))) return false;
      if ([...attributes].some(([key, value]) => !/^on[A-Z]/.test(key) && /aria-label|\bt\(/.test(value))) return false;
      return !/[\p{L}\p{N}{]/u.test(textOf(content)) && !/\b(?:alt|aria-label)=(?!["']["'])/.test(content);
    },
  },
  { id: "image-text", severity: "major", message: "image without `alt`; use an empty one for decoration", test: ({ name, attributes }) => ["img", "Image"].includes(name) && !attributes.has("alt") && !attributes.has("...") },
  { id: "click-target", severity: "blocker", message: "click on an element that the keyboard cannot reach", test: ({ name, attributes }) => /^(?:div|span|li|p|section|article|tr|td)$/.test(name) && attributes.has("onClick") && !(attributes.has("role") && attributes.has("tabIndex")) },
  { id: "tab-order", severity: "major", message: "positive `tabIndex` changes the keyboard order", test: ({ attributes }) => /^["'{\s]*[1-9]/.test(attributes.get("tabIndex") ?? "") },
];

/** The call, array, or concatenation that holds a string, so a class list split into several strings is read whole. */
function classList(masked, source, start, end) {
  let depth = 0;
  for (let from = start - 1; from >= 0; from -= 1) {
    if (/[)\]}]/.test(masked[from])) depth += 1;
    else if (/[([{]/.test(masked[from])) {
      if (depth > 0) depth -= 1;
      else if (masked[from] === "{") break;
      else {
        for (let to = from; to < masked.length; to += 1) {
          if (/[([{]/.test(masked[to])) depth += 1;
          else if (/[)\]}]/.test(masked[to]) && (depth -= 1) === 0) return source.slice(from, to);
        }
        break;
      }
    }
  }
  const before = masked.slice(0, start).match(/[^{};,=:]*$/)[0].length;
  return source.slice(start - before, end + masked.slice(end).match(/^[^{};,]*/)[0].length);
}

export function checkSource(text, path) {
  const source = withoutComments(text);
  const found = [];
  for (const rule of LINE_RULES) {
    source.split("\n").forEach((line, index) => {
      if (path.endsWith(".css") && rule.skipLine?.test(line)) return;
      for (const match of line.matchAll(rule.pattern)) {
        if (!rule.skip?.test(line.slice(0, match.index))) found.push(finding(rule, index + 1, match[0]));
      }
    });
  }
  if (!path.endsWith(".css")) {
    const elements = path.endsWith(".ts") ? [] : readElements(source);
    for (const element of elements) {
      for (const rule of ELEMENT_RULES) if (rule.test(element)) found.push(finding(rule, element.line, element.source));
      for (const rule of CLASS_RULES) if (rule.test(element.attributes.get("className") ?? "")) found.push(finding(rule, element.line, element.source));
    }
    // Class names kept outside the element, in a constant or a .styles.ts file.
    const masked = source.replace(new RegExp(STRING.source, "g"), blank);
    for (const match of source.matchAll(new RegExp(STRING.source, "g"))) {
      if (elements.some(({ start, end }) => match.index >= start && match.index < end)) continue;
      for (const rule of CLASS_RULES) if (rule.test(match[0]) && rule.test(classList(masked, source, match.index, match.index + match[0].length))) found.push(finding(rule, lineAt(source, match.index), match[0]));
    }
  }
  const order = ["blocker", "major", "minor"];
  return found.map((item) => ({ path, ...item })).sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity) || a.line - b.line);
}

/** Reads the first argument of a call; `index` is the place after the opening parenthesis. */
function firstArgument(masked, source, index) {
  let depth = 0;
  for (let end = index; end < masked.length; end += 1) {
    if (/[([{]/.test(masked[end])) depth += 1;
    else if (depth === 0 && /[),]/.test(masked[end])) return source.slice(index, end).trim();
    else if (/[)\]}]/.test(masked[end])) depth -= 1;
  }
  return source.slice(index, index + 60);
}

/** Lists the texts a file shows: message keys with their values, text written in the code, and calls it cannot resolve. */
export function readTexts(text, messages = {}) {
  const source = withoutComments(text);
  const masked = source.replace(new RegExp(STRING.source, "g"), blank);
  const texts = [];
  const languages = Object.keys(messages);
  const declarations = [...source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*(?:await\s+)?(?:useTranslations|getTranslations)(?:<[^>]*>)?\(/g)].map((match) => {
    const argument = firstArgument(masked, source, match.index + match[0].length);
    const namespace = argument === "" ? "" : (argument.match(/^(["'`])([\w.-]+)\1$/)?.[2] ?? argument.match(/^\{[\s\S]*\bnamespace:\s*(["'`])([\w.-]+)\1/)?.[2]);
    // The translator is valid until the block that declares it closes.
    let depth = 0;
    let end = match.index;
    for (; end < masked.length && depth >= 0; end += 1) depth += masked[end] === "{" ? 1 : masked[end] === "}" ? -1 : 0;
    return { name: match[1], start: match.index, end, namespace };
  });
  // A component can receive the translator under another name: translate={t}.
  const passed = [...masked.matchAll(/\b(\w+)(?:=\{|:\s*)(\w+)\s*[,})]/g)].filter((match) => match[2] === "t" || declarations.some(({ name }) => name === match[2])).map((match) => match[1]);
  const names = new Set(["t", "translate", ...passed, ...declarations.map(({ name }) => name)]);
  for (const call of masked.matchAll(/(?<![\w.$])(\w+)(?:\.(?:rich|markup|raw))?\(/g)) {
    if (!names.has(call[1]) || /\bfunction\s+$/.test(masked.slice(0, call.index))) continue;
    const line = lineAt(source, call.index);
    const argument = firstArgument(masked, source, call.index + call[0].length);
    const declaration = declarations.findLast(({ name, start, end }) => name === call[1] && start < call.index && call.index < end);
    const literal = argument.match(/^(["'`])([^"'`$]+)\1$/)?.[2];
    const [, , first, , second] = argument.match(/^[^?]+\?\s*(["'])([^"']+)\1\s*:\s*(["'])([^"']+)\3$/) ?? [];
    const keys = literal ? [literal] : first ? [first, second] : [];
    if (keys.length === 0 || declaration?.namespace === undefined) {
      texts.push({ line, unresolved: `${call[0]}${argument.replace(/\s+/g, " ").slice(0, 60)})` });
      continue;
    }
    for (const name of keys) {
      const key = [declaration.namespace, name].filter(Boolean).join(".");
      texts.push({ line, key, values: Object.fromEntries(languages.map((language) => [language, key.split(".").reduce((node, part) => node?.[part], messages[language])])) });
    }
  }
  const literal = (index, value) => {
    if (/\p{L}{2}/u.test(value)) texts.push({ line: lineAt(source, index), literal: value.replace(/\s+/g, " ").trim() });
  };
  for (const match of source.matchAll(/(?<=[\w"'}/]>)([^<>{}]+(?=<\/)|(?!\s*\()[^<>{}=;]+(?=<[A-Za-z]|\{))/g)) literal(match.index + match[1].search(/\S|$/), match[1]);
  for (const match of source.matchAll(/(?<=[\w"'}/]>\s*)\{\s*(["'`])([^"'`$]+)\1\s*\}/g)) literal(match.index, match[2]);
  for (const match of source.matchAll(/\b(?:aria-label|placeholder|title|alt|label)=\{?\s*(["'`])([^"'`$]+)\1/g)) literal(match.index, match[2]);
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

/**
 * Colors that the eye receives for a text and its background. `layers` go from the text to the page root, each with
 * its background `rgb` and `alpha`, and the `opacity` that fades the text and the background together.
 */
export function visibleColors(text, layers, page) {
  const over = (top, bottom) => {
    const alpha = top.alpha + bottom.alpha * (1 - top.alpha);
    return { alpha, rgb: top.rgb.map((channel, index) => (alpha === 0 ? 0 : (channel * top.alpha + bottom.rgb[index] * bottom.alpha * (1 - top.alpha)) / alpha)) };
  };
  let front = text;
  let back = { rgb: [0, 0, 0], alpha: 0 };
  for (const layer of layers) {
    front = over(front, layer);
    back = over(back, layer);
    front = { ...front, alpha: front.alpha * layer.opacity };
    back = { ...back, alpha: back.alpha * layer.opacity };
  }
  const base = { rgb: page, alpha: 1 };
  return [over(front, base).rgb, over(back, base).rgb];
}

// Runs inside the browser page, so it can use only the page and the two functions it receives.
function inspectPage(contrast, colors) {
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
    sidewaysAreas: [], lowContrast: [], contrastToCheckByEye: [], cutText: [], fixedText: [], smallTargets: [], unnamedControls: [],
  };

  const texts = [...document.body.querySelectorAll("*")].filter((element) => shown(element) && !element.closest("svg, script, style, noscript") && [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.data.trim()));

  // A text that keeps its size when the root font doubles ignores the font size that the person chose.
  const root = document.documentElement;
  const still = document.createElement("style");
  still.textContent = "*, ::before, ::after { transition: none !important }";
  document.head.append(still);
  const previous = root.style.fontSize;
  const sizes = texts.map((element) => getComputedStyle(element).fontSize);
  root.style.fontSize = `${Number.parseFloat(result.rootFontSize) * 2}px`;
  texts.forEach((element, index) => {
    if (getComputedStyle(element).fontSize === sizes[index]) result.fixedText.push(label(element));
  });
  root.style.fontSize = previous;
  still.remove();

  for (const element of document.body.querySelectorAll("*")) {
    if (shown(element) && /auto|scroll/.test(getComputedStyle(element).overflowX) && element.scrollWidth > element.clientWidth + 1) result.sidewaysAreas.push(`${label(element)} ${element.scrollWidth} in ${element.clientWidth}`);
  }
  const isCut = (element) => [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.data.trim() && isNodeCut(element, node));
  const isNodeCut = (element, node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const text = range.getBoundingClientRect();
    const spare = Number.parseFloat(getComputedStyle(element).fontSize) / 4;
    for (const parent of chain(element)) {
      const { overflowX, overflowY } = getComputedStyle(parent);
      if (/auto|scroll/.test(overflowX + overflowY)) return false;
      const box = parent.getBoundingClientRect();
      const outside = text.right <= box.left || text.left >= box.right || text.bottom <= box.top || text.top >= box.bottom;
      if (/hidden|clip/.test(overflowX + overflowY) && (outside || box.width <= 1 || box.height <= 1)) return false;
      if (/hidden|clip/.test(overflowX) && (text.right > box.right + 1 || text.left < box.left - 1)) return true;
      if (/hidden|clip/.test(overflowY) && (text.bottom > box.bottom + spare || text.top < box.top - spare)) return true;
    }
    return false;
  };

  for (const element of texts) {
    const style = getComputedStyle(element);
    if (isCut(element)) result.cutText.push(label(element));
    if (element.closest("[aria-hidden=true], :disabled, [aria-disabled=true]")) continue;

    const layers = [];
    let unknown = false;
    let opaque = false;
    for (const parent of chain(element)) {
      const parentStyle = getComputedStyle(parent);
      if (!opaque && parentStyle.backgroundImage !== "none") unknown = true;
      const color = read(parentStyle.backgroundColor);
      opaque ||= color.alpha === 1;
      layers.push({ ...color, opacity: Number(parentStyle.opacity) });
      if (layers.at(-1).opacity < 1) opaque = false;
    }
    if (unknown) {
      result.contrastToCheckByEye.push(label(element));
      continue;
    }
    const scheme = getComputedStyle(document.documentElement).colorScheme;
    const page = scheme.includes("dark") && !scheme.includes("light") ? [18, 18, 18] : read("Canvas").rgb;
    const ratio = contrast(...colors(read(style.color), layers, page));
    const size = Number.parseFloat(style.fontSize);
    const needed = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < needed) result.lowContrast.push(`${label(element)} ${ratio.toFixed(2)}:1, needs ${needed}:1`);
  }

  for (const control of document.body.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=checkbox], [role=switch], [role=tab], [role=menuitem]")) {
    if (!shown(control)) continue;
    const labelled = (control.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join("");
    const read = control.cloneNode(true);
    for (const hidden of read.querySelectorAll("[aria-hidden=true]")) hidden.remove();
    const image = [...read.querySelectorAll("img[alt], [aria-label], svg title")].map((node) => node.getAttribute("alt") || node.getAttribute("aria-label") || node.textContent).join("");
    const inner = ["SELECT", "TEXTAREA", "INPUT"].includes(control.tagName) ? (/^(?:submit|button|reset)$/.test(control.type) ? control.value : "") : read.textContent;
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

export const pageScript = () => `(() => {\n${contrastRatio}\n${visibleColors}\n${inspectPage}\nreturn inspectPage(contrastRatio, visibleColors);\n})()`;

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
  const folder = ["messages", "src/messages", "src/i18n/messages"].map((path) => join(root, path)).find((path) => existsSync(path));
  if (!folder) return {};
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
    if (Object.keys(messages).length === 0) console.log("No messages folder found: the keys below have no text, and a missing message is not reported.");
    for (const file of files) {
      for (const item of readTexts(readFileSync(file, "utf8"), messages)) {
        const values = Object.entries(item.values ?? {}).map(([language, value]) => `${language}: ${value === undefined ? "MISSING" : JSON.stringify(value)}`).join(" | ");
        const shown = item.key ? `${item.key}  ${values}` : item.unresolved ? `key not resolved, read the code: ${item.unresolved}` : `in the code: ${JSON.stringify(item.literal)}`;
        console.log(`${name(file)}:${item.line}  ${shown}`);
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
