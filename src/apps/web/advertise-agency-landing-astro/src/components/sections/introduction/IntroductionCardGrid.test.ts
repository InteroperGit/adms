// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/sections/introduction/IntroductionCardGrid.astro";
import { render } from "@tests/helpers/render";

it("passes content and dimensions to the grid and card", async () => {
  const body = await render(Component, {
    columns: 3,
    cards: [
      {
        title: "Example",
        description: "Copy",
        variant: "light",
        width: 2,
        height: 3,
        href: "/#order-inquiry",
      },
    ],
  });
  expect(body.querySelector(".grid")).toHaveStyle("--card-columns: 3");
  expect(body.querySelector(".grid-card")).toHaveStyle(
    "--card-width: 2; --card-height: 3",
  );
  expect(getByRole(body, "link", { name: "Example" })).toHaveAttribute(
    "href",
    "/#order-inquiry",
  );
});
