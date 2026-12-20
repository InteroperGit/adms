// Compile-only examples for the resolved article contract.
import type { Article } from "@/types/features/articles/article";

export const article = {
  title: "Sample",
  description: "Synthetic article",
  status: "draft",
  content: [
    {
      type: "paragraph",
      status: "published" as const,
      paragraphs: ["Synthetic copy"],
    },
  ],
} satisfies Article;

export const published = { ...article, status: "published" } satisfies Article;
export const invalidStatus = {
  ...article,
  // @ts-expect-error An article cannot use the project-only demo status.
  status: "demo",
} satisfies Article;
export const invalidContent = {
  ...article,
  // @ts-expect-error An article contains typed blocks, not strings.
  content: ["Synthetic copy"],
} satisfies Article;
