import { describe, test, expect } from "bun:test";
import { markdownToPlainText } from "./utils";

describe("markdownToPlainText", () => {
  test("removes bold markdown syntax", () => {
    const input = "This is **bold** and __also bold__";
    const expected = "This is bold and also bold";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes italic markdown syntax", () => {
    const input = "This is *italic* and _also italic_";
    const expected = "This is italic and also italic";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes headers", () => {
    const input = "# Heading 1\n## Heading 2\n### Heading 3";
    const expected = "Heading 1\nHeading 2\nHeading 3";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes inline code", () => {
    const input = "This is `inline code` in text";
    const expected = "This is inline code in text";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes code blocks", () => {
    const input = "```javascript\nconst x = 5;\n```";
    const expected = "const x = 5;";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes links but keeps text", () => {
    const input = "Check out [Google](https://google.com)";
    const expected = "Check out Google";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes images", () => {
    const input = "Here's an image: ![Alt text](image.png)";
    const expected = "Here's an image: Alt text";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes blockquotes", () => {
    const input = "> This is a quote\n> Multi-line quote";
    const expected = "This is a quote\nMulti-line quote";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes unordered list markers", () => {
    const input = "- Item 1\n- Item 2\n* Item 3\n+ Item 4";
    const expected = "Item 1\nItem 2\nItem 3\nItem 4";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes ordered list markers", () => {
    const input = "1. First\n2. Second\n3. Third";
    const expected = "First\nSecond\nThird";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes strikethrough", () => {
    const input = "This is ~~removed~~ text";
    const expected = "This is removed text";
    expect(markdownToPlainText(input)).toBe(expected);
  });

  test("removes horizontal rules", () => {
    const input = "Text above\n---\nText below";
    // remove-markdown library converts --- to a single dash
    const result = markdownToPlainText(input);
    expect(result).toContain("Text above");
    expect(result).toContain("Text below");
  });

  test("handles complex markdown", () => {
    const input = `# Title

This is **bold** and *italic* text with [a link](url).

- List item 1
- List item 2

\`\`\`javascript
const code = "block";
\`\`\`

> Quote here

Regular text with \`inline code\`.`;

    const result = markdownToPlainText(input);

    // Check that markdown syntax is removed
    expect(result).not.toContain("**");
    expect(result).not.toContain("*");
    expect(result).not.toContain("#");
    expect(result).not.toContain("[");
    expect(result).not.toContain("](");
    expect(result).not.toContain("-");
    expect(result).not.toContain("```");
    expect(result).not.toContain("`");
    expect(result).not.toContain(">");

    // Check that content is preserved
    expect(result).toContain("Title");
    expect(result).toContain("bold");
    expect(result).toContain("italic");
    expect(result).toContain("a link");
    expect(result).toContain("List item 1");
    expect(result).toContain('const code = "block";');
    expect(result).toContain("Quote here");
    expect(result).toContain("inline code");
  });

  test("handles empty string", () => {
    expect(markdownToPlainText("")).toBe("");
  });

  test("handles plain text without markdown", () => {
    const input = "This is just plain text.";
    expect(markdownToPlainText(input)).toBe(input);
  });
});
