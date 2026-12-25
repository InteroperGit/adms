// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import { render } from "@tests/helpers/render";
import ScrollTopAction from "@/components/site-shell/action-rail/ScrollTopAction.astro";

it("renders an accessible control", async () => {
  const body = await render(ScrollTopAction);
  expect(
    getByRole(body, "button", { name: "Вернуться наверх" }),
  ).toHaveAttribute("type", "button");
  expect(body.querySelector("[data-action-rail-top] svg")).toBeInTheDocument();
});
