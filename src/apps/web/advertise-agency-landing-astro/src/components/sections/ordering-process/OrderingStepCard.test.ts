// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/ordering-process/OrderingStepCard.astro";
import { orderingProcess } from "@/content/sections/orderingProcess";
import { render } from "@tests/helpers/render";

it("renders a numbered list item with its configured heading", async () => {
  const step = orderingProcess.steps[0];
  const body = await render(Component, { step });
  const item = body.querySelector(":scope > article")!;

  expect(item).toHaveClass("card-surface", "ordering-card");
  expect(item).toHaveAttribute("tabindex", "0");
  expect(item).toHaveAccessibleName(step.title);
  expect(item.querySelector(".ordering-step-number")).toHaveStyle({
    "--ordering-number": `url(${JSON.stringify(step.numberIcon)})`,
  });
  expect(item.querySelector("h3")).toHaveTextContent(step.title);
  expect(item.querySelectorAll(".ordering-responsibilities ul")).toHaveLength(
    2,
  );
});
