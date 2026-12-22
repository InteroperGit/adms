// Resolve About blocks against catalogue and publication policy.
import type { ContentBlock } from "@/types/features/articles/contentBlocks";

type Options = {
  serviceIds: readonly string[];
  visibleServiceIds: readonly string[];
  projectIds: readonly string[];
  visibleProjectIds: readonly string[];
  projectCount?: { value: string | number; label: string };
  source: string;
};

export function resolveAboutBlocks(
  content: readonly ContentBlock[],
  options: Options,
): ContentBlock[] {
  const serviceIds = new Set(options.serviceIds);
  const visibleServiceIds = new Set(options.visibleServiceIds);
  const projectIds = new Set(options.projectIds);
  const visibleProjectIds = new Set(options.visibleProjectIds);

  for (const block of content) {
    if (block.type !== "catalog-cards") {
      continue;
    }

    const knownIds = block.catalog === "service" ? serviceIds : projectIds;
    const unknownIds = block.recordIds.filter((id) => !knownIds.has(id));
    if (unknownIds.length > 0) {
      throw new Error(
        `${options.source}: Unknown ${block.catalog} ids: ` +
          unknownIds.join(", "),
      );
    }
  }

  const blocks = content.flatMap((block) => {
    if (block.id === "project-count" && !options.projectCount) {
      return [];
    }
    if (block.type !== "catalog-cards") {
      return [block];
    }
    const visibleIds =
      block.catalog === "service" ? visibleServiceIds : visibleProjectIds;
    const recordIds = block.recordIds.filter((id) => visibleIds.has(id));
    return recordIds.length > 0 ? [{ ...block, recordIds }] : [];
  });

  const countBlock = blocks.find((block) => block.id === "project-count");
  if (options.projectCount && countBlock?.type === "paragraph") {
    countBlock.paragraphs = [
      `${options.projectCount.value} ${options.projectCount.label}`,
    ];
  }

  return blocks;
}
