// @vitest-environment node
import { expect, it, vi } from "vitest";
import Component from "./PricingGuidance.astro";
import { render } from "@tests/helpers/render";

vi.mock("@/content/features/catalog/pricing", () => ({
  pricing: {
    costFactors: { heading: "Factors", items: ["Size"] },
    estimateGuidance: {
      heading: "Estimate",
      text: "Describe your project",
      actionLabel: "Request estimate",
    },
    inquiry: { href: "/contacts" },
  },
}));

it("links the estimate guidance to the inquiry form", async () => {
  const body = await render(Component, {});
  const link = body.querySelector("a");
  expect(link).toHaveTextContent("Request estimate");
  expect(link).toHaveAttribute("href", "/contacts");
  expect(link).toHaveClass("site-button--outline");
});
