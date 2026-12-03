// Minimal Markdown parser of the roadmap viewer, with no dependencies and no network.
// Covers what the roadmap documents use: headings, paragraphs, lists (with checklists), tables,
// quotes, code, horizontal rules, links, bold, italic, and inline code. It returns a tree that
// Markdown.tsx renders as React elements, so document HTML is never injected. HTML comments are dropped.

export type Inline =
  | { type: "text"; text: string }
  | { type: "code"; text: string }
  | { type: "strong"; children: Inline[] }
  | { type: "em"; children: Inline[] }
  | { type: "link"; href: string; children: Inline[] };

export type ListItem = { check: boolean | null; content: Inline[]; children: ListBlock | null };
export type ListBlock = { type: "list"; ordered: boolean; items: ListItem[] };

export type Block =
  | { type: "heading"; level: number; id: string; content: Inline[] }
  | { type: "code"; lang: string; text: string }
  | { type: "rule" }
  | { type: "quote"; blocks: Block[] }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] }
  | ListBlock
  | { type: "paragraph"; content: Inline[] };

export type Heading = { id: string; level: number; text: string };
export type Document = { blocks: Block[]; headings: Heading[] };

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_[\]()]/g, "")
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

type Rule = { pattern: RegExp; build: (match: RegExpExecArray) => { prefix: string; node: Inline } };

// In order of precedence when two rules match at the same place.
const RULES: Rule[] = [
  { pattern: /`([^`]+)`/, build: (m) => ({ prefix: "", node: { type: "code", text: m[1] } }) },
  {
    pattern: /!?\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/,
    build: (m) => ({ prefix: "", node: { type: "link", href: m[2], children: parseInline(m[1]) } }),
  },
  { pattern: /\*\*([^*]+)\*\*/, build: (m) => ({ prefix: "", node: { type: "strong", children: parseInline(m[1]) } }) },
  {
    pattern: /(^|[^\w*])\*([^*\s][^*]*)\*(?!\w)/,
    build: (m) => ({ prefix: m[1], node: { type: "em", children: parseInline(m[2]) } }),
  },
  {
    pattern: /(^|[^\w])_([^_\s][^_]*)_(?!\w)/,
    build: (m) => ({ prefix: m[1], node: { type: "em", children: parseInline(m[2]) } }),
  },
];

export function parseInline(text: string): Inline[] {
  const result: Inline[] = [];
  let rest = text;
  while (rest) {
    let best: { match: RegExpExecArray; rule: Rule } | null = null;
    for (const rule of RULES) {
      const match = rule.pattern.exec(rest);
      if (match && (!best || match.index < best.match.index)) best = { match, rule };
    }
    if (!best) {
      result.push({ type: "text", text: rest });
      break;
    }
    const { prefix, node } = best.rule.build(best.match);
    const before = rest.slice(0, best.match.index) + prefix;
    if (before) result.push({ type: "text", text: before });
    result.push(node);
    rest = rest.slice(best.match.index + best.match[0].length);
  }
  return result;
}

// The plain text of inline content, for headings in the table of contents.
export function plainText(content: Inline[]): string {
  return content.map((node) => ("text" in node ? node.text : plainText(node.children))).join("");
}

const isTableSeparator = (line: string) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());

const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

function buildList(lines: { indent: number; ordered: boolean; text: string }[]): ListBlock {
  const root: ListBlock = { type: "list", ordered: lines[0].ordered, items: [] };
  const stack: { indent: number; list: ListBlock }[] = [{ indent: lines[0].indent, list: root }];
  for (const line of lines) {
    let top = stack[stack.length - 1];
    if (line.indent > top.indent && top.list.items.length) {
      const parent = top.list.items[top.list.items.length - 1];
      parent.children ??= { type: "list", ordered: line.ordered, items: [] };
      stack.push({ indent: line.indent, list: parent.children });
    } else {
      while (stack.length > 1 && line.indent < stack[stack.length - 1].indent) stack.pop();
    }
    top = stack[stack.length - 1];
    const task = line.text.match(/^\[([ xX])\]\s+(.*)$/);
    top.list.items.push({
      check: task ? task[1] !== " " : null,
      content: parseInline(task ? task[2] : line.text),
      children: null,
    });
  }
  return root;
}

export function parse(markdown: string): Document {
  const lines = markdown.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const headings: Heading[] = [];
  const used = new Map<string, number>();

  function blocks(source: string[]): Block[] {
    const result: Block[] = [];
    let index = 0;
    while (index < source.length) {
      const line = source[index];

      if (/^\s*$/.test(line)) {
        index++;
        continue;
      }

      const fence = line.match(/^\s*(```|~~~)\s*([\w-]*)/);
      if (fence) {
        const body: string[] = [];
        index++;
        while (index < source.length && !source[index].trim().startsWith(fence[1])) body.push(source[index++]);
        index++;
        result.push({ type: "code", lang: fence[2], text: body.join("\n") });
        continue;
      }

      const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (heading) {
        let id = slug(heading[2]) || "section";
        const count = used.get(id);
        if (count) {
          used.set(id, count + 1);
          id += `-${count + 1}`;
        } else {
          used.set(id, 1);
        }
        const content = parseInline(heading[2]);
        headings.push({ id, level: heading[1].length, text: plainText(content) });
        result.push({ type: "heading", level: heading[1].length, id, content });
        index++;
        continue;
      }

      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
        result.push({ type: "rule" });
        index++;
        continue;
      }

      if (/^\s*>/.test(line)) {
        const quote: string[] = [];
        while (index < source.length && /^\s*>/.test(source[index])) quote.push(source[index++].replace(/^\s*>\s?/, ""));
        result.push({ type: "quote", blocks: blocks(quote) });
        continue;
      }

      if (line.includes("|") && index + 1 < source.length && isTableSeparator(source[index + 1])) {
        const head = cells(line).map(parseInline);
        const rows: Inline[][][] = [];
        index += 2;
        while (index < source.length && source[index].includes("|") && source[index].trim()) {
          rows.push(cells(source[index++]).map(parseInline));
        }
        result.push({ type: "table", head, rows });
        continue;
      }

      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        const items: { indent: number; ordered: boolean; text: string }[] = [];
        while (index < source.length) {
          const current = source[index];
          const item = current.match(LIST_ITEM);
          if (item) {
            items.push({ indent: item[1].length, ordered: /\d/.test(item[2]), text: item[3] });
            index++;
          } else if (items.length && /^\s{2,}\S/.test(current) && !/^\s*([-*+]|\d+[.)])\s+/.test(current)) {
            items[items.length - 1].text += ` ${current.trim()}`;
            index++;
          } else {
            break;
          }
        }
        result.push(buildList(items));
        continue;
      }

      const paragraph: string[] = [];
      while (
        index < source.length &&
        source[index].trim() &&
        !/^(#{1,6}\s|\s*(```|~~~)|\s*>|\s*([-*+]|\d+[.)])\s+)/.test(source[index]) &&
        !(source[index].includes("|") && index + 1 < source.length && isTableSeparator(source[index + 1]))
      ) {
        paragraph.push(source[index++].trim());
      }
      // A line no block recognized becomes its own paragraph instead of stalling the loop.
      if (!paragraph.length) paragraph.push(source[index++].trim());
      result.push({ type: "paragraph", content: parseInline(paragraph.join(" ")) });
    }
    return result;
  }

  return { blocks: blocks(lines), headings };
}
