import assert from "node:assert/strict";
import { test } from "node:test";
import { findUnsupportedMarkup } from "../../../lib/blogMarkup.ts";

test("flags JSX, HTML, image placeholders and a repeated title", () => {
  for (const bad of [
    '<motion.div className="x">',
    "<h2>Hi</h2>",
    "[Image: a desk. Alt text: desk]",
    "# Title\n\nText",
    "<!-- note -->",
    "a stray ` tick\n\n<div>\n\nanother ` tick",
  ])
    assert.equal(findUnsupportedMarkup(bad).length, 1, bad);
});

test("allows Markdown, code samples, autolinks and comparisons", () => {
  for (const ok of [
    "## Heading\n\n| a | b |\n| --- | --- |\n| 1 | 2 |",
    "```jsx\n# comment\n<motion.div />\n```",
    "~~~\n<div>\n~~~",
    "```html\n<div>",
    "Use `<Image />` here",
    "Use ``<Image /> with ` inside`` here",
    "See <https://example.com>",
    "Write to <hello@example.com>",
    "Windows lines\r\n\r\n```\r\n<div>\r\n```\r\n",
    "An escaped \\<div> is text",
    "if a < b and c > d",
    "![Alt](/blog-covers/x.png)",
    "",
  ])
    assert.deepEqual(findUnsupportedMarkup(ok), [], ok);
});

test("still flags markup that follows a code sample", () => {
  assert.equal(
    findUnsupportedMarkup("```\ncode\n```\n\n<div>\n\n```\nmore\n```").length,
    1,
  );
});
