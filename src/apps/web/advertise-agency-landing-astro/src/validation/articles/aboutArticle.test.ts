import { describe, expect, it } from "vitest";
import {
  aboutArticleMetadataSchema,
  aboutArticleSchema,
} from "@/validation/articles/aboutArticle";

const metadata = {
  title: "О нас",
  subtitle: "Команда и подход",
  description: "Комплексное оформление бизнеса.",
  status: "published",
};
const paragraph = {
  type: "paragraph",
  paragraphs: ["От идеи до монтажа."],
  status: "published",
};

describe("About article schema", () => {
  it("accepts valid metadata and a non-empty block stream", () => {
    expect(aboutArticleMetadataSchema.parse(metadata)).toEqual(metadata);
    expect(
      aboutArticleSchema.parse({ ...metadata, content: [paragraph] }),
    ).toMatchObject({ content: [paragraph] });
  });

  it("rejects missing metadata, empty content, and unsupported fields", () => {
    expect(
      aboutArticleMetadataSchema.safeParse({ ...metadata, extra: true })
        .success,
    ).toBe(false);
    expect(
      aboutArticleSchema.safeParse({ ...metadata, content: [] }).success,
    ).toBe(false);
    expect(
      aboutArticleSchema.safeParse({
        ...metadata,
        content: [{ type: "html", html: "<script />", status: "published" }],
      }).success,
    ).toBe(false);
  });
});
