// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/introduction/IntroductionLocation.astro";
import { render } from "@tests/helpers/render";

it("renders the location in a badge", async () => {
  const body = await render(Component, { location: "Test city" });
  expect(body).toHaveTextContent("Test city");
  expect(body.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});
