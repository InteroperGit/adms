// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import { render } from "@tests/helpers/render";
import CollapseAction from "@/components/site-shell/action-rail/CollapseAction.astro";

it("renders an accessible control", async () => {
  const body = await render(CollapseAction);
  expect(
    getByRole(body, "button", { name: "Свернуть панель действий" }),
  ).toHaveAttribute("type", "button");
});
