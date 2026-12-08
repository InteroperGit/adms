// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/ProductionGuidance.astro";
// prettier-ignore
import { productionAndGuaranteesContent } from
  "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("renders supplied general guidance and its decorative icon", async () => {
  const body = await render(Component, {
    items: productionAndGuaranteesContent.guidance.items,
    label: productionAndGuaranteesContent.guidance.ariaLabel,
  });

  expect(body.querySelector(".production-card h3")).toHaveTextContent(
    productionAndGuaranteesContent.guidance.items[0].title,
  );
  expect(body.querySelector(".production-card-visuals")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector(".card-carousel")).toHaveAttribute(
    "aria-label",
    productionAndGuaranteesContent.guidance.ariaLabel,
  );
  expect(body.querySelector(".card-carousel-controls")).toBeNull();
  expect(body.querySelectorAll(".production-card h3")).toHaveLength(
    productionAndGuaranteesContent.guidance.items.length,
  );
  expect(
    [...body.querySelectorAll(".production-card h3")].map(
      (heading) => heading.textContent,
    ),
  ).toEqual(
    productionAndGuaranteesContent.guidance.items.map((item) => item.title),
  );
});
