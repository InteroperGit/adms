// Page-owned context is passed by composition, never read from authored MDX.
import type { Project } from "@/types/catalog/projects";
import type { OrderFormBlock } from "@/types/features/articles/contentBlocks";
import { getOrderFormRegistration } from "@/validation/forms/orderFormRegistry";

export type ArticleContext =
  | {
      kind: "project";
      projectId: Project["id"];
      category?: string | null;
      published: boolean;
    }
  | {
      kind: "service";
      serviceId: string;
      category: string;
      published: boolean;
    };

/** Select the form by its trusted owner and registered category. */
export function getArticleFormRegistration(
  block: OrderFormBlock,
  owner?: ArticleContext,
) {
  if (
    !owner ||
    block.context !== owner.kind ||
    block.category !== owner.category
  ) {
    return undefined;
  }
  return getOrderFormRegistration(owner.kind, owner.category, block.formId);
}
