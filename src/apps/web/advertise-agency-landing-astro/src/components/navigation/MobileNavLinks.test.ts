// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./MobileNavLinks.astro";
import { render } from "../../../tests/helpers/render";

it("renders mobile destinations with icons and separators", async () => {
  const body = await render(Component, {
    items: [
      { label: "About", href: "/unrelated", icon: "users" },
      { label: "Other", href: "/other" },
    ],
  });

  expect(body.querySelectorAll("a")).toHaveLength(2);
  expect(body.querySelector("ul")).not.toHaveClass("menu");
  expect(body.querySelectorAll("a svg")).toHaveLength(2);
  expect(body.querySelector("a svg")).toHaveClass("lucide-users-round");
  expect(body.querySelectorAll("hr")).toHaveLength(1);
});
