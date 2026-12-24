// Renders the parsed Markdown as React elements. Tables use the design system Table and checklist marks
// its read-only Checkbox; the rest is document prose, styled by the design system Prose.
// Repository links become page routes; other repository files open in the editor.
import { Checkbox } from "@fradelli/ui/checkbox";
import { ExternalLink } from "@fradelli/ui/lucide-icons";
import { Prose } from "@fradelli/ui/prose";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@fradelli/ui/table";
import { Fragment, useMemo, type ReactNode } from "react";
import { useRoadmapContext } from "../lib/context";
import { editorHref, normalizePath, routeFor } from "../lib/roadmap";
import { anchorHref } from "../lib/route";
import { parse, parseInline, type Block, type Inline, type ListBlock } from "./parse";

type Link = { href: string; external?: boolean; file?: boolean };
type Resolve = (href: string) => Link;

const FILE_CODE = /^(?:projects|standards|templates)\/\S+$/;

function useResolver(fromPath: string): { resolve: Resolve; codeLink: (text: string) => string | null } {
  const { data, index, route } = useRoadmapContext();
  // Only the page path, not the whole route: following an anchor of the same page must not parse the document again.
  const page = route.raw;
  return useMemo(() => {
    const base = fromPath.split("/").slice(0, -1).join("/");
    const resolve: Resolve = (href) => {
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { href, external: true };
      const [rawPath, anchor] = href.split("#");
      if (!rawPath) return { href: anchorHref(page, anchor ?? "") };
      let decoded = rawPath;
      try {
        decoded = decodeURI(rawPath);
      } catch {
        // Keep the original path.
      }
      const path = normalizePath(`${base ? `${base}/` : ""}${decoded}`);
      const target = routeFor(index, path, anchor);
      return target ? { href: target } : { href: editorHref(data, path), file: true };
    };
    // Inline code naming a playbook file links to its page; paths of other repositories stay text.
    const codeLink = (text: string) => (FILE_CODE.test(text) ? routeFor(index, text.replace(/[.,;:]$/, "")) : null);
    return { resolve, codeLink };
  }, [data, index, page, fromPath]);
}

type Tools = { resolve: Resolve; codeLink: (text: string) => string | null };

function inlines(content: Inline[], tools: Tools, inLink = false): ReactNode {
  return content.map((node, position) => {
    switch (node.type) {
      case "text":
        return <Fragment key={position}>{node.text}</Fragment>;
      case "code": {
        const target = inLink ? null : tools.codeLink(node.text);
        return target ? (
          <a key={position} href={target}>
            <code>{node.text}</code>
          </a>
        ) : (
          <code key={position}>{node.text}</code>
        );
      }
      case "strong":
        return <strong key={position}>{inlines(node.children, tools, inLink)}</strong>;
      case "em":
        return <em key={position}>{inlines(node.children, tools, inLink)}</em>;
      case "link": {
        const link = tools.resolve(node.href);
        return (
          <a key={position} href={link.href} {...(link.external ? { target: "_blank", rel: "noopener" } : {})}>
            {inlines(node.children, tools, true)}
            {link.file ? <ExternalLink aria-hidden="true" className="ml-1 inline size-3.5 align-[-2px]" /> : null}
          </a>
        );
      }
    }
  });
}

function List({ list, tools }: { list: ListBlock; tools: Tools }) {
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag>
      {list.items.map((item, position) => (
        <li key={position} data-check={item.check === null ? undefined : item.check ? "done" : "open"}>
          {item.check === null ? (
            inlines(item.content, tools)
          ) : (
            <span className="flex items-start gap-2">
              <Checkbox checked={item.check} readOnly aria-label={item.check ? "Done" : "Open"} className="mt-1" />
              <span>{inlines(item.content, tools)}</span>
            </span>
          )}
          {item.children ? <List list={item.children} tools={tools} /> : null}
        </li>
      ))}
    </Tag>
  );
}

function blocks(list: Block[], tools: Tools): ReactNode {
  return list.map((block, position) => {
    switch (block.type) {
      case "heading": {
        const Tag = `h${block.level}` as "h1";
        return (
          <Tag key={position} id={block.id}>
            {inlines(block.content, tools)}
          </Tag>
        );
      }
      case "code":
        return (
          <pre key={position} data-lang={block.lang || undefined}>
            <code>{block.text}</code>
          </pre>
        );
      case "rule":
        return <hr key={position} />;
      case "quote":
        return <blockquote key={position}>{blocks(block.blocks, tools)}</blockquote>;
      case "table":
        return (
          <Table key={position} className="my-3 text-sm">
            <TableHeader>
              <TableRow>
                {block.head.map((cell, column) => (
                  <TableHead key={column}>{inlines(cell, tools)}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row, line) => (
                <TableRow key={line}>
                  {row.map((cell, column) => (
                    <TableCell key={column} className="align-top whitespace-normal">
                      {inlines(cell, tools)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );
      case "list":
        return <List key={position} list={block} tools={tools} />;
      case "paragraph": {
        const first = block.content[0];
        const placeholder = first?.type === "text" && first.text.startsWith("Not recorded in the original version");
        return (
          <p key={position} className={placeholder ? "placeholder" : undefined}>
            {inlines(block.content, tools)}
          </p>
        );
      }
    }
  });
}

// A whole document, without its first-level title, which the page header already shows.
export function useMarkdown(source: string, fromPath: string) {
  const tools = useResolver(fromPath);
  return useMemo(() => {
    const document = parse(source.replace(/^\s*#\s.*\n?/, ""));
    return { headings: document.headings, body: <Prose className="document-prose">{blocks(document.blocks, tools)}</Prose> };
  }, [source, tools]);
}

// One line of Markdown inside other text, such as the next action of an ACTIVE block.
export function InlineMarkdown({ source, fromPath }: { source: string; fromPath: string }) {
  const tools = useResolver(fromPath);
  return <Prose inline>{inlines(parseInline(source.replace(/\s+/g, " ").trim()), tools)}</Prose>;
}
