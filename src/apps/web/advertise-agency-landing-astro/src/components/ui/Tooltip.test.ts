// @vitest-environment node
import { expect, it } from "vitest";
import Tooltip from "@/components/ui/Tooltip.astro";
import { render } from "@tests/helpers/render";

it("renders tooltip metadata around slotted content", async () => {
  const body = await render(
    Tooltip,
    {
      text: "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
      position: "top",
    },
    { default: "<button>Open</button>" },
  );
  const tooltip = body.querySelector(".site-tooltip");
  expect(tooltip).toHaveAttribute(
    "data-tip",
    "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
  );
  expect(tooltip).toHaveClass("site-tooltip-top");
  expect(tooltip?.querySelector("button")).not.toBeNull();
});

it.each(["top", "bottom", "left", "right"] as const)(
  "renders the %s placement",
  async (position) => {
    const body = await render(Tooltip, {
      text: "Settings",
      position,
      hideWhenInactive: true,
    });
    expect(body.querySelector(".site-tooltip")).toHaveClass(
      `site-tooltip-${position}`,
      "site-tooltip-hide-inactive",
    );
  },
);
