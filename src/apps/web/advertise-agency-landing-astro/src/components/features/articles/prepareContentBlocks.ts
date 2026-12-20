// Prepare article navigation and references from already visible blocks.
import type {
  ContentBlock,
  HeadingBlock,
} from "@/types/features/articles/contentBlocks";

const NON_ANCHOR_CHARACTERS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-|-$/g;
const OWN_ANCHOR_TYPES = new Set([
  "heading",
  "chart",
  "image",
  "image-gallery",
  "order-form",
]);

type HeadingWithTarget = HeadingBlock & { anchor: string; parent?: string };

function createHeadingAnchor(heading: HeadingBlock, usedIds: Set<string>) {
  if (heading.id) {
    return heading.id;
  }
  const base =
    heading.text
      .toLowerCase()
      .trim()
      .replace(NON_ANCHOR_CHARACTERS, "-")
      .replace(EDGE_HYPHENS, "") || "heading";
  let anchor = base;
  let suffix = 2;
  while (usedIds.has(anchor)) {
    anchor = `${base}-${suffix++}`;
  }
  usedIds.add(anchor);
  return anchor;
}

export function prepareContentBlocks(visibleBlocks: ContentBlock[]) {
  // Reserve authored IDs first, including IDs on blocks later in the article.
  const usedIds = new Set(
    visibleBlocks.flatMap((block) => (block.id ? [block.id] : [])),
  );
  const anchors = new Map<ContentBlock, string>();
  const tocHeadings: HeadingWithTarget[] = [];
  let parentSectionAnchor: string | undefined;

  for (const block of visibleBlocks) {
    if (block.type !== "heading" || (block.level !== 2 && block.level !== 3)) {
      continue;
    }
    const anchor = createHeadingAnchor(block, usedIds);
    anchors.set(block, anchor);
    if (block.level === 2) {
      parentSectionAnchor = anchor;
    }
    tocHeadings.push({
      ...block,
      anchor,
      parent: block.level === 3 ? parentSectionAnchor : undefined,
    });
  }

  const footnoteForTable = (id?: string) => {
    if (!id) {
      return undefined;
    }
    const note = visibleBlocks.find(
      (block) => block.type === "footnote" && block.targetId === id,
    );
    return note?.type === "footnote" && note.id && note.reference
      ? { reference: note.reference, href: `#${note.id}` }
      : undefined;
  };
  return { anchors, tocHeadings, footnoteForTable };
}

// Blocks with their own fragment target must not duplicate it on the wrapper.
export function wrapperId(block: ContentBlock) {
  return OWN_ANCHOR_TYPES.has(block.type) ? undefined : block.id;
}
