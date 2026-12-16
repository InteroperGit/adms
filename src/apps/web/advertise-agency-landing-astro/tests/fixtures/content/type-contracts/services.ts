// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/catalog/services";
import type { z } from "astro/zod";
import type { serviceArticleSourceSchema } from "@/validation/articles/serviceArticles";

type ArticleSource = z.output<typeof serviceArticleSourceSchema>;

export const mdxSource = {
  format: "mdx",
  entry: "sample",
} satisfies ArticleSource;
export const jsonSource = {
  format: "json",
  entry: "sample",
  reason: "Synthetic fixture",
} satisfies ArticleSource;
export const inlineSource = {
  format: "json",
  reason: "Legacy fixture",
  // @ts-expect-error Inline article fields are not valid sources.
  title: "Sample",
  description: "Synthetic article",
  status: "draft",
  content: [],
} satisfies ArticleSource;

export const value = {
  heading: "TEST_HEADING",
  introduction: "TEST_INTRODUCTION",
  action: { href: "/test", label: "TEST_ACTIONLABEL" },

  cards: [
    {
      id: "sample",
      title: "TEST_CARD_TITLE",
      description: "TEST_CARD_DESCRIPTION",
      width: 1,
      height: 1,
      variant: "neutral",
    },
  ],
  items: [
    {
      id: "sample",
      name: "TEST_NAME",
      description: "TEST_DESCRIPTION",
      status: "draft",

      href: "/services/sample/",
      article: {
        title: "Sample",
        description: "Synthetic article",
        status: "draft",
        content: [
          {
            type: "paragraph",
            paragraphs: ["Synthetic copy"],
          },
        ],
      },
    },
  ],
  demoNotice: "TEST_DEMONOTICE",
} satisfies Domain.ServicesContent;

export const Service = value.items[0] satisfies Domain.Service;
export const invalid = {
  ...value,
  // @ts-expect-error Service status must retain its domain type.
  items: [{ ...value.items[0], status: "invalid" }],
} satisfies Domain.ServicesContent;
