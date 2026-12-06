// @vitest-environment node
import { expect, it } from "vitest";
import { getAllByRole, getByText } from "@testing-library/dom";
import Component from "@/components/sections/about/AboutProcessCard.astro";
import { render } from "@tests/helpers/render";

it("renders ordered authored steps and the strapline", async () => {
  const body = await render(Component, {
    steps: [
      { title: "First", description: "First description" },
      { title: "Second", description: "Second description" },
    ],
    strapline: "Together",
  });
  expect(getAllByRole(body, "listitem")).toHaveLength(2);
  expect(getByText(body, "01")).toHaveAttribute("aria-hidden", "true");
  expect(getByText(body, "Second description")).toBeInTheDocument();
  expect(getByText(body, "Together")).toBeInTheDocument();
});
