// @vitest-environment node
import { expect, it } from "vitest";
import Tooltip from "./Tooltip.astro";
import { render } from "../../../tests/helpers/render";

it("renders daisyUI tooltip metadata around slotted content", async () => {
  const body = await render(
    Tooltip,
    {
      text: "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
      position: "top",
    },
    { default: "<button>Open</button>" },
  );
  const tooltip = body.querySelector(".tooltip");
  expect(tooltip).toHaveAttribute(
    "data-tip",
    "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
  );
  expect(tooltip).toHaveClass("tooltip-top");
  expect(tooltip?.querySelector("button")).not.toBeNull();
});
