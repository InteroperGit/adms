import { expect, it } from "vitest";
import type { OrderFormBlock } from "@/types/features/articles/contentBlocks";
import {
  type ArticleContext,
  getArticleFormRegistration,
} from "./articleContext";

const block: OrderFormBlock = {
  type: "order-form",
  status: "published",
  context: "project",
  category: "led-letters",
  formId: "led-letters",
};
const owner: ArticleContext = {
  kind: "project",
  projectId: "synthetic-project-1",
  category: "led-letters",
  published: true,
};

it("selects the registered form independently of publication status", () => {
  expect(getArticleFormRegistration(block, owner)?.formId).toBe("led-letters");
  expect(
    getArticleFormRegistration(
      { ...block, status: "draft" },
      { ...owner, published: false },
    )?.formId,
  ).toBe("led-letters");
});

it("rejects absent and mismatched owners and unregistered forms", () => {
  expect(getArticleFormRegistration(block)).toBeUndefined();
  for (const change of [
    { context: "service" as const },
    { category: "other" },
    { formId: "unknown" },
  ]) {
    expect(
      getArticleFormRegistration({ ...block, ...change }, owner),
    ).toBeUndefined();
  }
});
