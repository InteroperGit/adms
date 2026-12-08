// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/GuidanceCard.astro";
// prettier-ignore
import { productionAndGuaranteesContent } from
  "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("renders a guarantee card with a decorative icon", async () => {
  const item = productionAndGuaranteesContent.guidance.items[0];
  const body = await render(Component, { ...item, number: 1 });
  const card = body.querySelector(":scope > article");

  expect(card).toHaveClass("card-surface", "production-card");
  expect(card).toHaveAttribute("tabindex", "0");
  expect(card?.querySelector("h3")).toHaveTextContent(item.title);
  expect(body.querySelector(".production-card-visuals")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});

it("shows an outlined number for cards beyond the supplied SVGs", async () => {
  const item = productionAndGuaranteesContent.guidance.items[0];
  const body = await render(Component, { ...item, number: 7 });

  expect(
    body.querySelector(".production-card-number-fallback"),
  ).toHaveTextContent("7");
});
