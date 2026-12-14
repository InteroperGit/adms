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
        action: { label: "Подробнее", href: "/services/lettering/" },
      },
    ],
  });
  expect(body.querySelector(".grid")).toHaveStyle("--card-columns: 3");
  expect(body.querySelector(".grid-card")).toHaveStyle(
    "--card-width: 2; --card-height: 3",
  );
  expect(getByRole(body, "link", { name: "Подробнее" })).toHaveAttribute(
    "href",
    "/services/lettering/",
  );
});

it("passes optional card settings and preserves the section heading default", async () => {
  const body = await render(Component, {
    columns: 2,
    cards: [
      { title: "Default", description: "Copy" },
      {
        title: "Configured",
        description: "Copy",
        layout: "action-right",
        actionStyle: "filled",
        action: { label: "Details", href: "/details/" },
      },
    ],
  });
  expect(
    [...body.querySelectorAll("h2")].map((heading) => heading.textContent),
  ).toEqual(["Default", "Configured"]);
  expect(
    body.querySelector(".content--action-right .action--filled"),
  ).toHaveTextContent("Details");
});
