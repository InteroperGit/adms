// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/GuidanceCard.astro";
// prettier-ignore
import { productionAndGuaranteesContent } from
  "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("renders a guarantee card with a decorative icon", async () => {
  const item = productionAndGuaranteesContent.guidance.items[0];
  const body = await render(Component, item);
  const card = body.querySelector(":scope > article");

  expect(card).toHaveClass("card-surface", "production-card");
  expect(card).toHaveAttribute("tabindex", "0");
  expect(card?.querySelector("h3")).toHaveTextContent(item.title);
  expect(body.querySelector(".production-card-icon")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});
