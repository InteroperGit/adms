// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/sections/about/AboutSection.astro";
import { render } from "@tests/helpers/render";

it("connects its heading and renders statistics and the process panel", async () => {
  const body = await render(Component, {});
  const section = body.querySelector("#about");
  const heading = getByRole(body, "heading", { level: 2 });
  expect(section).toHaveAttribute("aria-labelledby", heading.id);
  expect(section?.querySelectorAll("dl dt").length).toBeGreaterThan(0);
  expect(section?.querySelectorAll("dl dd").length).toBeGreaterThan(0);
  expect(section?.querySelectorAll("ol li")).toHaveLength(4);
  expect(section?.querySelector(".image-carousel")).toBeNull();
});
