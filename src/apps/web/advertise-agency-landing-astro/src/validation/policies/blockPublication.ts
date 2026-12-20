// Share editorial gates between validators, renderers and indexable routes.
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import type { SiteMode } from "@/types/site/site";

/** Filter blocks by mode and remove dangling footnotes. */
export function getVisibleBlocks(
  blocks: ContentBlock[],
  mode: SiteMode = "production",
): ContentBlock[] {
  const visible = blocks.flatMap((block): ContentBlock[] => {
    if (mode === "production" && block.status !== "published") {
      return [];
    }
    return [block];
  });
  // Repeat when a note targets another removed note, keeping every surviving
  // native fragment valid after draft filtering without changing source IDs.
  let result = visible;
  while (true) {
    const ids = new Set(result.map((block) => block.id));
    const next = result.filter(
      (block) =>
        block.type !== "footnote" || !block.targetId || ids.has(block.targetId),
    );
    if (next.length === result.length) {
      return next;
    }
    result = next;
  }
}
