// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
// prettier-ignore
import fixture
  from "@/../tests/fixtures/content/site/content/businessSolutions.json";
import { businessSolutionsSchema } from "@/validation/catalog/businessSolutions";
import Component from "@/components/sections/business-solutions/media/BusinessSolutionGallery.astro";
import { render } from "@tests/helpers/render";

const carousel = businessSolutionsSchema.parse(fixture).items[0]?.carousel;

if (!carousel) {
  throw new Error("Business solutions fixture needs a carousel");
}

it("renders the labelled carousel and rights caption", async () => {
  const body = await render(Component, {
    solutionId: "solution-a",
    carousel,
  });

  expect(body.querySelector("figure")).toBeInTheDocument();
  const caption = body.querySelector("figcaption");
  expect(caption).toHaveClass("sr-only");
  expect(caption).toHaveTextContent(carousel.mediaSource);
  expect(caption).toHaveTextContent(carousel.mediaRights);
  expect(body.querySelector("image-carousel")).toBeNull();
});

it("names each enabled carousel from its solution", async () => {
  const enabledCarousel = {
    ...carousel,
    options: { ...carousel.options, enabled: true },
    items: carousel.items.map((item, index) => ({
      ...item,
      enabled: index === 0,
    })),
  };
  const body = await render(Component, {
    solutionId: "solution-b",
    carousel: enabledCarousel,
  });
  const region = getByRole(body, "region", {
    name: carousel.itemLabel,
  });

  expect(region).toHaveAttribute("id", "business-solutions-solution-b");
});
