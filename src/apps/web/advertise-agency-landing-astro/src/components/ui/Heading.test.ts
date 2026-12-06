// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/Heading.astro";
import { render } from "@tests/helpers/render";

it("renders multiple accents and preserves intervening text", async () => {
  const body = await render(Component, { text: "A <b>one</b> B <b>two</b>" });
  expect(body.textContent).toBe("A one B two");
  expect(body.querySelectorAll("span")).toHaveLength(2);
});
