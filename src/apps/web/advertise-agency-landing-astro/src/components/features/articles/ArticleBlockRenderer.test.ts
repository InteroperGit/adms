// Verify dispatch keeps prepared article navigation and block data together.
// @vitest-environment node
import { expect, it } from "vitest";
import ArticleBlockRenderer from "./ArticleBlockRenderer.astro";
import { prepareContentBlocks } from "./prepareContentBlocks";
import { render } from "@tests/helpers/render";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";

it("renders a heading with its prepared fragment target", async () => {
  const block: ContentBlock = {
    type: "heading",
    status: "published",
    level: 2,
    text: "Project details",
  };
  const body = await render(ArticleBlockRenderer, {
    block,
    index: 0,
    prepared: prepareContentBlocks([block]),
  });

  expect(body.querySelector("h2#project-details")).toHaveTextContent(
    "Project details",
  );
});
