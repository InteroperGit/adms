// @vitest-environment node
// Each variant has a visible label and decorative punctuation.
import { expect, it } from "vitest";
import CalloutBlock from "@/components/features/articles/blocks/CalloutBlock.astro";
import { render } from "@tests/helpers/render";

it.each([
  ["important", "Важно", "circle-alert"],
  ["tip", "Совет", "circle-check"],
  ["warning", "Внимание", "triangle-alert"],
  ["takeaway", "Главная мысль", "lightbulb"],
] as const)("renders %s with its label", async (variant, label, icon) => {
  const body = await render(CalloutBlock, {
    block: {
      type: "callout",
      status: "published" as const,
      variant,
      text: "Thought",
    },
  });
  expect(body.querySelector("aside")).toHaveTextContent(label);
  expect(body.querySelector("aside")).toHaveTextContent("Thought");
  expect(body.querySelector(`.lucide-${icon}`)).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector("h2, h3")).toBeNull();
});
