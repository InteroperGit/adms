// @vitest-environment node
// Source markup stays semantic and link-only without browser execution.
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import ArticleSource from "@/components/features/articles/common/ArticleSource.astro";

it("renders a labeled source link with a native destination", async () => {
  const body = await render(ArticleSource, {
    source: { label: "Report", url: "https://example.com/report" },
  });

  const link = body.querySelector(".article-source a");
  expect(link).toHaveTextContent("Report");
  expect(link).toHaveAttribute("href", "https://example.com/report");
});
