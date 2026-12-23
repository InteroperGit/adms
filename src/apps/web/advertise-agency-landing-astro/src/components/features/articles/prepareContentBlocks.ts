// Prepare article navigation and references from already visible blocks.
import type {
  ContentBlock,
  HeadingBlock,
} from "@/types/features/articles/contentBlocks";

const CYRILLIC_TRANSLITERATION: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};
const MARK_PATTERN = /\p{Mark}/u;
const ASCII_ALPHANUMERIC_PATTERN = /^[a-z0-9]$/;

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
  const base = transliterateHeading(heading.text) || "heading";
  let anchor = base;
  let suffix = 2;
  while (usedIds.has(anchor)) {
    anchor = `${base}-${suffix++}`;
  }
  usedIds.add(anchor);
  return anchor;
}

function transliterateHeading(text: string) {
  const normalized = text.normalize("NFKD").toLowerCase();
  let slug = "";
  let needsSeparator = false;

  for (const character of normalized) {
    if (MARK_PATTERN.test(character)) {
      continue;
    }
    const transliterated = CYRILLIC_TRANSLITERATION[character] ?? character;
    if (ASCII_ALPHANUMERIC_PATTERN.test(transliterated)) {
      if (needsSeparator && slug) {
        slug += "-";
      }
      slug += transliterated;
      needsSeparator = false;
    } else if (transliterated) {
      for (const part of transliterated) {
        if (ASCII_ALPHANUMERIC_PATTERN.test(part)) {
          if (needsSeparator && slug) {
            slug += "-";
          }
          slug += part;
          needsSeparator = false;
        } else {
          needsSeparator = true;
        }
      }
    } else {
      needsSeparator = true;
    }
  }

  return slug;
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
