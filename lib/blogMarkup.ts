import { fromMarkdown } from "mdast-util-from-markdown";

// Articles are rendered as Markdown, so HTML, JSX and editor notes would
// reach readers as raw text. Code samples may contain anything.
const PROBLEMS = {
  markup:
    "Contains HTML, JSX or import/export code. Use Markdown, and put code in backticks or a code block.",
  image:
    "Contains an [Image: ...] placeholder. Add a real image or remove the line.",
  title:
    'Contains a top-level "# " heading. The page already shows the title, so start sections with "## ".',
};

const HTML_TAGS = new Set(
  "a abbr article aside audio b blockquote body br button canvas code dd del details div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input ins kbd label li link main mark meta nav ol option p picture pre s script section select small source span strong style sub summary sup svg table tbody td textarea tfoot th thead title tr u ul video".split(
    " ",
  ),
);
const TAG = /(?<!\\)<(\/?)([A-Za-z][\w.]*)(?=[\s/>])/g;
const OTHER_CODE =
  /(?<!\\)<(?:!--|\/?>)|\{\/\*|^import\s(?:.*\sfrom\s*)?["']|^export\s+(?:default|const|function)\s/m;
const IMAGE_NOTE = /^(?:[\s>*_+-]|\d+[.)]\s)*\[Image:/im;

type MarkdownNode = {
  type: string;
  depth?: number;
  children?: MarkdownNode[];
  position?: { start: { offset?: number }; end: { offset?: number } };
};

function hasTag(prose: string): boolean {
  for (const match of prose.matchAll(TAG)) {
    const [tag, slash, name] = match;
    const rest = prose.slice(match.index + tag.length);
    if (HTML_TAGS.has(name.toLowerCase())) {
      // "a <b and c" is a comparison; a real tag closes or has attributes
      if (/^\s*\/?>|^\s+[\w:-]+\s*=|^\s*\{/.test(rest)) return true;
    } else if (/^[A-Z]|\./.test(name)) {
      // Promise<Blog> is a type, not a component
      const isType =
        !slash && rest[0] === ">" && /\w/.test(prose[match.index - 1] ?? "");
      if (!isType) return true;
    }
  }
  return false;
}

/** One readable problem per kind found. Empty means publishable. */
export function findUnsupportedMarkup(content: string): string[] {
  let prose = content;
  let hasTitle = false;
  const visit = (node: MarkdownNode) => {
    if (node.type === "heading" && node.depth === 1) hasTitle = true;
    if (node.type === "code" || node.type === "inlineCode") {
      const start = node.position?.start.offset ?? 0;
      const end = node.position?.end.offset ?? 0;
      // Same length, so the offsets of later nodes stay correct
      prose =
        prose.slice(0, start) + "`".repeat(end - start) + prose.slice(end);
    }
    node.children?.forEach(visit);
  };
  visit(fromMarkdown(content));

  const problems: string[] = [];
  if (hasTag(prose) || OTHER_CODE.test(prose)) problems.push(PROBLEMS.markup);
  if (IMAGE_NOTE.test(prose)) problems.push(PROBLEMS.image);
  if (hasTitle) problems.push(PROBLEMS.title);
  return problems;
}
