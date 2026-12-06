// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import { render } from "@tests/helpers/render";
import RestoreAction from "@/components/site-shell/action-rail/RestoreAction.astro";

it("renders an accessible control", async () => {
  const body = await render(RestoreAction);
  expect(
    getByRole(body, "button", { name: "Развернуть панель действий" }),
  ).toHaveAttribute("type", "button");
});
