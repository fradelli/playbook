import { expect, test } from "vitest";
import { parse, parseInline } from "./markdown.utils";

test("reads the blocks that the items use", () => {
  const types = parse("## Title\n\nText `code`.\n\n- [x] Done\n  - Inner\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n```js\n# no\n```\n\n> Quote");

  expect(types.map((block) => block.type)).toEqual(["heading", "paragraph", "list", "table", "code", "quote"]);
});

test("keeps HTML as text and drops comments", () => {
  expect(parse("<script>alert(1)</script><!-- hidden -->")).toEqual([
    { type: "paragraph", content: [{ type: "text", text: "<script>alert(1)</script>" }] },
  ]);
});

test("reads links and marks inside a line", () => {
  expect(parseInline("See [**this**](a.md) and _that_")).toEqual([
    { type: "text", text: "See " },
    { type: "link", href: "a.md", children: [{ type: "strong", children: [{ type: "text", text: "this" }] }] },
    { type: "text", text: " and " },
    { type: "em", children: [{ type: "text", text: "that" }] },
  ]);
});
