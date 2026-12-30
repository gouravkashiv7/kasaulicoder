import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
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

test("reads code samples inside list items like the renderer does", () => {
  for (const marker of ["-", "1."]) {
    const pad = " ".repeat(marker.length + 1);
    const sample = `${marker} \`\`\`html\n${pad}<div>\n${pad}\`\`\`\n\nafter`;
    assert.deepEqual(findUnsupportedMarkup(sample), [], sample);
    assert.equal(findUnsupportedMarkup(`${sample}\n\n<section>`).length, 1);
  }
});

test("allows text that only looks like a tag", () => {
  for (const ok of [
    "Array<string> and Promise<Blog> and Map<object>",
    "if a <b and c> d",
    "Set <your name> here",
    "[x](<my file.png>)",
    "Text\n\n    <div>indented code</div>\n\nText",
  ])
    assert.deepEqual(findUnsupportedMarkup(ok), [], ok);
});

test("flags less common forms of unsupported markup", () => {
  for (const bad of [
    "> [Image: x]",
    "- [Image: x]",
    "**[Image: x]**",
    "Title\n===\n\nText",
    "<>\n\nText\n\n</>",
    "{/* note */}",
    'import X from "y"',
    "export const x = 1;",
    "- a ` tick\n- <div>\n- another ` tick",
    'Read <a href="/x">this</a>',
    "one<br>two",
    "<motion.div\n  initial={{ opacity: 0 }}\n>",
  ])
    assert.equal(findUnsupportedMarkup(bad).length, 1, bad);
});

test("every draft in docs/blog-drafts can be published as written", () => {
  const dir = new URL("../../../docs/blog-drafts/", import.meta.url);
  const drafts = readdirSync(dir).filter((f) => /^\d+-.*\.md$/.test(f));
  assert.equal(drafts.length, 12);
  for (const file of drafts) {
    const [, body] = readFileSync(new URL(file, dir), "utf8").split(
      /^## Post content.*$/m,
    );
    assert.ok(body?.trim(), `${file} has no post content`);
    assert.deepEqual(findUnsupportedMarkup(body), [], file);
  }
});
