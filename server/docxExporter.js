import {
  AlignmentType,
  Document,
  ExternalHyperlink,
  Footer,
  HeadingLevel,
  LevelFormat,
  Packer,
  PageNumber,
  Paragraph,
  TextRun,
} from "docx";
import { marked } from "marked";

const headingLevels = {
  1: HeadingLevel.HEADING_1,
  2: HeadingLevel.HEADING_2,
  3: HeadingLevel.HEADING_3,
  4: HeadingLevel.HEADING_4,
  5: HeadingLevel.HEADING_5,
  6: HeadingLevel.HEADING_6,
};

function buildTextRun(text, formatting = {}) {
  return new TextRun({
    text,
    bold: formatting.bold,
    italics: formatting.italics,
    strike: formatting.strike,
    font: formatting.code ? "Courier New" : undefined,
    size: formatting.code ? 20 : undefined,
    color: formatting.link ? "2563EB" : undefined,
  });
}

function renderInline(tokens = [], formatting = {}) {
  const children = [];

  for (const token of tokens) {
    if (!token) {
      continue;
    }

    if (token.type === "text") {
      if (token.tokens && token.tokens.length > 0 && token.tokens[0] !== token) {
        children.push(...renderInline(token.tokens, formatting));
      } else if (token.text) {
        children.push(buildTextRun(token.text, formatting));
      }
      continue;
    }

    if (token.type === "strong") {
      children.push(...renderInline(token.tokens, { ...formatting, bold: true }));
      continue;
    }

    if (token.type === "em") {
      children.push(...renderInline(token.tokens, { ...formatting, italics: true }));
      continue;
    }

    if (token.type === "codespan") {
      children.push(buildTextRun(token.text || "", { ...formatting, code: true }));
      continue;
    }

    if (token.type === "del") {
      children.push(...renderInline(token.tokens, { ...formatting, strike: true }));
      continue;
    }

    if (token.type === "br") {
      children.push(new TextRun({ break: 1 }));
      continue;
    }

    if (token.type === "link") {
      const linkChildren = renderInline(
        token.tokens && token.tokens.length > 0 ? token.tokens : [{ type: "text", text: token.text || token.href || "" }],
        { ...formatting, link: true },
      );

      children.push(
        new ExternalHyperlink({
          children: linkChildren.length > 0 ? linkChildren : [buildTextRun(token.href || "", { ...formatting, link: true })],
          link: token.href,
        }),
      );
      continue;
    }

    if (token.raw) {
      children.push(buildTextRun(token.raw, formatting));
    }
  }

  return children;
}

function paragraphFromInlineTokens(tokens, options = {}) {
  return new Paragraph({
    children: renderInline(tokens),
    heading: options.heading,
    spacing: options.spacing || { after: 180, line: 300 },
    numbering: options.numbering,
    indent: options.indent,
    thematicBreak: options.thematicBreak,
  });
}

function renderList(items, ordered, level = 0) {
  const paragraphs = [];
  const reference = ordered ? "report-numbered" : "report-bullets";

  for (const item of items) {
    const paragraphToken = item.tokens?.find((token) => token.type === "paragraph" || token.type === "text");
    const paragraphTokens =
      paragraphToken?.tokens ||
      (paragraphToken?.text ? [{ type: "text", text: paragraphToken.text }] : item.tokens?.[0]?.tokens) ||
      [{ type: "text", text: item.text || "" }];

    paragraphs.push(
      paragraphFromInlineTokens(paragraphTokens, {
        numbering: { reference, level: Math.min(level, 2) },
        spacing: { after: 120, line: 280 },
      }),
    );

    for (const token of item.tokens || []) {
      if (token === paragraphToken) {
        continue;
      }

      if (token.type === "list") {
        paragraphs.push(...renderList(token.items || [], token.ordered, level + 1));
        continue;
      }

      if (token.type === "paragraph") {
        paragraphs.push(
          paragraphFromInlineTokens(token.tokens, {
            indent: { left: 720 + level * 360 },
            spacing: { after: 120, line: 280 },
          }),
        );
      }
    }
  }

  return paragraphs;
}

function renderBlocks(tokens = [], context = {}) {
  const paragraphs = [];

  for (const token of tokens) {
    if (!token || token.type === "space") {
      continue;
    }

    if (token.type === "heading") {
      paragraphs.push(
        paragraphFromInlineTokens(token.tokens, {
          heading: headingLevels[token.depth] || HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 140, line: 300 },
          indent: context.indent,
        }),
      );
      continue;
    }

    if (token.type === "paragraph") {
      paragraphs.push(paragraphFromInlineTokens(token.tokens, { indent: context.indent }));
      continue;
    }

    if (token.type === "list") {
      paragraphs.push(...renderList(token.items || [], token.ordered));
      continue;
    }

    if (token.type === "blockquote") {
      paragraphs.push(...renderBlocks(token.tokens || [], { indent: { left: 720 } }));
      continue;
    }

    if (token.type === "code") {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: token.text || "",
              font: "Courier New",
              size: 20,
            }),
          ],
          indent: context.indent,
          spacing: { after: 180, line: 280 },
        }),
      );
      continue;
    }

    if (token.type === "hr") {
      paragraphs.push(
        new Paragraph({
          thematicBreak: true,
          spacing: { before: 180, after: 180 },
        }),
      );
      continue;
    }

    if (token.type === "text" && token.tokens) {
      paragraphs.push(paragraphFromInlineTokens(token.tokens, { indent: context.indent }));
    }
  }

  return paragraphs;
}

function sanitizeFileName(value) {
  return (value || "company-research")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function exportReportToDocx({ companyName, report, generatedAt }) {
  const content = report?.trim();

  if (!content) {
    throw new Error("Cannot export an empty report");
  }

  const markdownTokens = marked.lexer(content);
  const sections = renderBlocks(markdownTokens);

  const document = new Document({
    creator: "Business Research App",
    title: `${companyName} Research Report`,
    description: "Claude-generated business research report",
    numbering: {
      config: [
        {
          reference: "report-bullets",
          levels: [
            { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT },
            { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT },
            { level: 2, format: LevelFormat.BULLET, text: "▪", alignment: AlignmentType.LEFT },
          ],
        },
        {
          reference: "report-numbered",
          levels: [
            { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT },
            { level: 1, format: LevelFormat.LOWER_LETTER, text: "%2.", alignment: AlignmentType.LEFT },
            { level: 2, format: LevelFormat.LOWER_ROMAN, text: "%3.", alignment: AlignmentType.LEFT },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {},
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `${companyName} Research Report`,
                    color: "787774",
                    size: 18,
                  }),
                  new TextRun({ text: "  |  ", color: "B0ACA4", size: 18 }),
                  new TextRun({ children: [PageNumber.CURRENT], color: "787774", size: 18 }),
                ],
              }),
            ],
          }),
        },
        children: sections,
      },
    ],
    styles: {
      default: {
        document: {
          run: {
            font: "Aptos",
            size: 22,
            color: "37352F",
          },
          paragraph: {
            spacing: {
              line: 300,
              after: 180,
            },
          },
        },
      },
      paragraphStyles: [
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: {
            size: 36,
            bold: true,
            color: "191919",
          },
          paragraph: {
            spacing: { before: 320, after: 160 },
          },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: {
            size: 28,
            bold: true,
            color: "191919",
          },
          paragraph: {
            spacing: { before: 260, after: 140 },
          },
        },
      ],
    },
  });

  const buffer = await Packer.toBuffer(document);

  return {
    buffer,
    fileName: `${sanitizeFileName(companyName)}-research-report-${(generatedAt || new Date().toISOString()).slice(0, 10)}.docx`,
  };
}
