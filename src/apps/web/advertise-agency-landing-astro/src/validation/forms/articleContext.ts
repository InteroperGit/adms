// Page-owned context is passed by composition, never read from authored MDX.
import type { OrderFormBlock } from "@/types/features/articles/contentBlocks";
import { getOrderFormRegistration } from "@/validation/forms/orderFormRegistry";

export interface ArticleContext {
  id: string;
  category?: string | null;
  published: boolean;
}

/** Select the form by its trusted owner and registered category. */
export function getArticleFormRegistration(
  block: OrderFormBlock,
  owner?: ArticleContext,
) {
  const category =
    owner?.category ?? (block.context === "service" ? owner?.id : undefined);
  if (!owner || !category || block.category !== category) {
    return undefined;
  }
  return getOrderFormRegistration(block.context, category, block.formId);
}
