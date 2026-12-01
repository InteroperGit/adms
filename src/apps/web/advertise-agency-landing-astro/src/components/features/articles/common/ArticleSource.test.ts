// @vitest-environment node
// Source markup stays semantic and link-only without browser execution.
import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render } from "../../../../../tests/helpers/render";
import ArticleSource from "./ArticleSource.astro";

const source = readFileSync(
  new URL("./ArticleSource.astro", import.meta.url),
  "utf8",
);

it("renders a labeled source link without a resting underline", async () => {
  const body = await render(ArticleSource, {
    source: { label: "Report", url: "https://example.com/report" },
  });

  const link = body.querySelector(".article-source a");
  expect(link).toHaveTextContent("Report");
  expect(link).toHaveAttribute("href", "https://example.com/report");
  expect(source).toContain("text-decoration: none");
  expect(source).toContain(".article-source a:hover");
});
