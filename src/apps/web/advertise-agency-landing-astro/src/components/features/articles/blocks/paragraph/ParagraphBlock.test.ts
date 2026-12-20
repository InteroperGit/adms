// @vitest-environment node
// Paragraph links are generated as native anchors from authored text.
import { expect, it } from "vitest";
import ParagraphBlock from "@/components/features/articles/blocks/paragraph/ParagraphBlock.astro";
import { render } from "@tests/helpers/render";

it("renders paragraphs and safe authored links", async () => {
  const body = await render(ParagraphBlock, {
    block: {
      type: "paragraph",
      status: "published" as const,
      paragraphs: ["Read https://example.test/guide today."],
    },
  });
  expect(body.querySelector("p")).toHaveTextContent("Read");
  expect(body.querySelector("a")).toHaveAttribute(
    "href",
    "https://example.test/guide",
  );
});

it("escapes unsafe URL text and preserves paragraph boundaries", async () => {
  const body = await render(ParagraphBlock, {
    block: {
      type: "paragraph",
      status: "published" as const,
      paragraphs: [
        "<strong>unsafe</strong> javascript:alert(1)",
        "Second paragraph",
      ],
    },
  });
  expect(body.querySelectorAll("p")).toHaveLength(2);
  expect(body.querySelector("strong")).toBeNull();
  expect(body.querySelector("a")).toBeNull();
  expect(body).toHaveTextContent("javascript:alert(1)");
});

it("renders structured inline formatting", async () => {
  const body = await render(ParagraphBlock, {
    block: {
      type: "paragraph",
      status: "published" as const,
      paragraphs: [
        [
          { type: "text", text: "Read " },
          { type: "strong", text: "this" },
          { type: "text", text: " and " },
          { type: "em", text: "that" },
          { type: "link", text: " guide", href: "https://example.test/guide" },
        ],
      ],
    },
  });
  expect(body.querySelector("strong")).toHaveTextContent("this");
  expect(body.querySelector("em")).toHaveTextContent("that");
  expect(body.querySelector("a")).toHaveAttribute(
    "href",
    "https://example.test/guide",
  );
});
