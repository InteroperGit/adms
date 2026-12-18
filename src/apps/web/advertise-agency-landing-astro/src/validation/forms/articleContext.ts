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

/** Require page publication and the exact owning category/context tuple. */
export function getArticleFormRegistration(
  block: OrderFormBlock,
  owner?: ArticleContext,
) {
  if (
    !owner?.published ||
    block.status === "draft" ||
    block.status === "demo" ||
    block.context !== owner.kind ||
    block.category !== owner.category
  ) {
    return undefined;
  }
  return getOrderFormRegistration(owner.kind, owner.category, block.formId);
}
