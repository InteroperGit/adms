// Compile the supported MDX authoring subset into one ordered block stream.
// Reject executable JSX/imports rather than silently discarding article data.
export const blockComponentTypes = Object.freeze({
  ParagraphBlock: "paragraph",
  HeadingBlock: "heading",
  TableOfContentsBlock: "table-of-contents",
  OrderedListBlock: "ordered-list",
  UnorderedListBlock: "unordered-list",
  TableBlock: "table",
  ChartBlock: "chart",
  ImageBlock: "image",
  ImageGalleryBlock: "image-gallery",
  VideoBlock: "video",
  OrderFormBlock: "order-form",
  QuoteBlock: "quote",
  CalloutBlock: "callout",
  FaqBlock: "faq",
  CatalogCardsBlock: "catalog-cards",
  LinkCardBlock: "link-card",
  DownloadBlock: "download",
  FootnoteBlock: "footnote",
});

/** Normalize allowlisted JSON components in source order. */
export function collectMdxBlocks(tree) {
  const blocks = [];
  for (const node of tree.children) {
    if (node.type === "yaml") {
      continue;
    }
    if (["heading", "paragraph", "list"].includes(node.type)) {
      throw new Error("Use an explicit block with a publication status");
    }
    if (node.type === "mdxJsxFlowElement") {
      const type = blockComponentTypes[node.name];
      const attribute = node.attributes[0];
      if (
        !type ||
        node.children.length ||
        node.attributes.length !== 1 ||
        attribute.type !== "mdxJsxAttribute" ||
        attribute.name !== "block" ||
        typeof attribute.value !== "string"
      ) {
        throw new Error("Use an allowlisted block with one JSON string prop");
      }
      const block = JSON.parse(attribute.value);
      if (block.type !== type) {
        throw new Error(`Component ${node.name} requires block type ${type}`);
      }
      blocks.push(block);
    } else {
      throw new Error(`Unsupported article MDX node: ${node.type}`);
    }
  }
  if (blocks.at(-1)?.type === "heading") {
    throw new Error("A heading must have content");
  }
  return blocks;
}

// ESTree describes fixed property reads only; authored expressions never run.
function propertyRead(object, property) {
  return {
    type: "MemberExpression",
    computed: false,
    optional: false,
    object: { type: "Identifier", name: object },
    property: { type: "Identifier", name: property },
  };
}

function expressionAttribute(name, object, property) {
  return {
    type: "mdxJsxAttribute",
    name,
    value: {
      type: "mdxJsxAttributeValueExpression",
      value: `${object}.${property}`,
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExpressionStatement",
              expression: propertyRead(object, property),
            },
          ],
        },
      },
    },
  };
}

/** Astro exposes the normalized stream through remarkPluginFrontmatter. */
export default function remarkContentBlocks() {
  return (tree, file) => {
    const blocks = collectMdxBlocks(tree);
    file.data.astro ??= {};
    file.data.astro.frontmatter ??= {};
    file.data.astro.frontmatter.content = blocks;
    // Render MDX through exactly the same component as JSON fallback.
    tree.children = [
      {
        type: "mdxJsxFlowElement",
        name: "ContentBlocks",
        attributes: [
          expressionAttribute("blocks", "frontmatter", "content"),
          expressionAttribute("context", "props", "context"),
        ],
        children: [],
      },
    ];
  };
}
