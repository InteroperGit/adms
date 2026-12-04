// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "./AboutSection.astro";
import { render } from "../../../../tests/helpers/render";

it("connects its heading and renders statistics and a decorative panel", async () => {
  const body = await render(Component, {});
  const section = body.querySelector("#about");
  const heading = getByRole(body, "heading", { level: 2 });
  expect(section).toHaveAttribute("aria-labelledby", heading.id);
  expect(section?.querySelectorAll("dl dt").length).toBeGreaterThan(0);
  expect(section?.querySelectorAll("dl dd").length).toBeGreaterThan(0);
  expect(section?.querySelector(".opening-media")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(section?.querySelector(".image-carousel")).toBeNull();
});
