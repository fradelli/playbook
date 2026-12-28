import { Checkbox } from "@fradelli/ui/checkbox";
import { Prose } from "@fradelli/ui/prose";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@fradelli/ui/table";
import { Fragment, type ReactNode, useMemo } from "react";
import { Link } from "react-router";
import { type Block, type Inline, type ListBlock, parse, parseInline } from "./markdown.utils";

/** Returns where a link of the text goes: an address of the board, one that starts with `https:`, or null. */
export type ResolveLink = (href: string) => string | null;

type MarkdownProps = {
  source: string;
  resolveLink: ResolveLink;
  /** Added to the level of each heading, so the text fits under the heading of its page. */
  headingOffset?: number;
};

function renderInline(content: Inline[], resolveLink: ResolveLink): ReactNode {
  return content.map((node, position) => {
    switch (node.type) {
      case "text":
        return <Fragment key={position}>{node.text}</Fragment>;
      case "code":
        return <code key={position}>{node.text}</code>;
      case "strong":
        return <strong key={position}>{renderInline(node.children, resolveLink)}</strong>;
      case "em":
        return <em key={position}>{renderInline(node.children, resolveLink)}</em>;
      case "link": {
        const address = resolveLink(node.href);
        const children = renderInline(node.children, resolveLink);

        if (address === null) {
          return <Fragment key={position}>{children}</Fragment>;
        }

        return address.startsWith("https:") ? (
          <a key={position} href={address} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ) : (
          <Link key={position} to={address}>
            {children}
          </Link>
        );
      }
    }
  });
}

function renderList(list: ListBlock, resolveLink: ResolveLink): ReactNode {
  const Tag = list.ordered ? "ol" : "ul";

  return (
    <Tag>
      {list.items.map((item, position) => (
        <li key={position}>
          {item.check === null ? (
            renderInline(item.content, resolveLink)
          ) : (
            <span className="flex items-start gap-2">
              <Checkbox checked={item.check} readOnly aria-label={item.check ? "Done" : "Open"} className="mt-1" />
              <span>{renderInline(item.content, resolveLink)}</span>
            </span>
          )}
          {item.children && renderList(item.children, resolveLink)}
        </li>
      ))}
    </Tag>
  );
}

function renderBlocks(blocks: Block[], resolveLink: ResolveLink, headingOffset: number): ReactNode {
  return blocks.map((block, position) => {
    switch (block.type) {
      case "heading": {
        const Tag = `h${Math.min(block.level + headingOffset, 6)}` as "h2";

        return <Tag key={position}>{renderInline(block.content, resolveLink)}</Tag>;
      }
      case "code":
        return (
          <pre key={position}>
            <code>{block.text}</code>
          </pre>
        );
      case "rule":
        return <hr key={position} />;
      case "quote":
        return <blockquote key={position}>{renderBlocks(block.blocks, resolveLink, headingOffset)}</blockquote>;
      case "table":
        return (
          <Table key={position}>
            <TableHeader>
              <TableRow>
                {block.head.map((cell, column) => (
                  <TableHead key={column} scope="col">
                    {renderInline(cell, resolveLink)}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row, line) => (
                <TableRow key={line}>
                  {row.map((cell, column) => (
                    <TableCell key={column} className="align-top whitespace-normal">
                      {renderInline(cell, resolveLink)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );
      case "list":
        return <Fragment key={position}>{renderList(block, resolveLink)}</Fragment>;
      case "paragraph":
        return <p key={position}>{renderInline(block.content, resolveLink)}</p>;
    }
  });
}

/** A text with paragraphs, lists, and tables. */
export function Markdown({ source, resolveLink, headingOffset = 0 }: MarkdownProps) {
  const blocks = useMemo(() => parse(source), [source]);

  return <Prose className="min-w-0 break-words">{renderBlocks(blocks, resolveLink, headingOffset)}</Prose>;
}

/** One line inside another text, such as a title or a criterion. */
export function InlineMarkdown({ source, resolveLink }: Omit<MarkdownProps, "headingOffset">) {
  return <Prose inline>{renderInline(parseInline(source.replace(/\s+/g, " ").trim()), resolveLink)}</Prose>;
}
