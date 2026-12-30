// Articles are rendered as Markdown, so HTML, JSX and editor notes would
// reach readers as raw text. Code samples may contain anything.
const FENCED_CODE =
  /^[ \t>]*(?:(?:[-*+]|\d+[.)])[ \t]+)?(`{3,}|~{3,})[^`\n]*\n[\s\S]*?(?:^[ \t>]*\1[`~]*[ \t]*$|$(?![\s\S]))/gm;
const INLINE_CODE = /(?<!`)(`+)(?!`)(?:(?!\n\s*\n)[\s\S])*?(?<!`)\1(?!`)/g;

const checks: { pattern: RegExp; problem: string }[] = [
  {
    pattern: /(?<!\\)<(?:!--|\/?[A-Za-z][\w.-]*(?=[\s/>]))/,
    problem:
      "Contains HTML or JSX tags. Use Markdown, or put code samples in a code block.",
  },
  {
    pattern: /^\s*\[Image:/im,
    problem:
      "Contains an [Image: ...] placeholder. Add a real image or remove the line.",
  },
  {
    pattern: /^ {0,3}# /m,
    problem:
      'Contains a "# " heading. The page already shows the title, so start sections with "## ".',
  },
];

/** One readable problem per kind found. Empty means publishable. */
export function findUnsupportedMarkup(content: string): string[] {
  const prose = content
    .replace(/\r\n/g, "\n")
    .replace(FENCED_CODE, "")
    .replace(INLINE_CODE, "code");
  return checks.filter((c) => c.pattern.test(prose)).map((c) => c.problem);
}
