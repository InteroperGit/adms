// @vitest-environment node
import { expect, it, vi } from "vitest";
import { visiblePricingExamples } from "@/content/features/catalog/pricing";
import Component from "@/components/sections/pricing/PricingExamplesSection.astro";
import { render } from "@tests/helpers/render";

vi.mock("@/content/features/catalog/pricing", () => ({
  pricing: {
    demo: { notice: "Demo prices", priceLabel: "Demo amount" },
    heading: "Pricing",
    introduction: "Examples",
    inquiry: { href: "/#order-inquiry", label: "Ask" },
    costFactors: { heading: "Factors", items: ["Size"] },
    estimateGuidance: {
      heading: "Estimate",
      text: "Contact us",
      actionLabel: "Request estimate",
    },
  },
  visiblePricingExamples: [
    {
      id: "demo",
      title: "Demo scope",
      description: "Description",
      dimensions: "2m",
      materials: ["Aluminium"],
      includedWork: ["Design"],
      exclusions: ["Power"],
      source: "Fixture",
      href: undefined,
      image: null,
      price: {
        type: "exact",
        amount: 1000,
        currency: "RUB",
        context: "demo",
        asOf: null,
        conditions: "Fixture only",
      },
      approval: {
        specifications: false,
        copy: false,
        price: false,
        reference: null,
        verifiedAt: null,
      },
    },
    {
      id: "second",
      title: "Second scope",
      description: "Another description",
      dimensions: "3m",
      materials: ["Steel"],
      includedWork: ["Installation"],
      exclusions: ["Electrical work"],
      source: "Fixture",
      href: undefined,
      image: null,
      price: {
        type: "exact",
        amount: 2000,
        currency: "RUB",
        context: "demo",
        asOf: null,
        conditions: "Fixture only",
      },
      approval: {
        specifications: false,
        copy: false,
        price: false,
        reference: null,
        verifiedAt: null,
      },
    },
  ],
}));

it("renders visible pricing examples and shared guidance", async () => {
  const body = await render(Component, {});
  expect(Component).toBeDefined();
  expect(body.querySelector("section#pricing")).toBeInTheDocument();
  expect(body.querySelector(".pricing-demo")).toBeNull();
  expect(body.querySelector("#pricing .card-carousel")).toHaveAttribute(
    "aria-label",
    "Pricing",
  );
  expect(body.querySelectorAll(".pricing-example")).toHaveLength(2);
  expect(body.querySelector(".pricing-example a")).toHaveTextContent("Ask");
  expect(body.querySelector(".pricing-example a")).toHaveAttribute(
    "href",
    "/#order-inquiry",
  );
  expect(body.querySelector(".pricing-guidance")).toBeInTheDocument();
  expect(
    Array.from(body.querySelectorAll(".pricing-example")).map(
      (card) => card.querySelector(".pricing-title")?.textContent,
    ),
  ).toEqual(["Demo scope", "Second scope"]);
});

it("omits the section when no pricing examples are visible", async () => {
  const examples = visiblePricingExamples.splice(0);
  try {
    const body = await render(Component, {});
    expect(body.querySelector("section#pricing")).toBeNull();
  } finally {
    visiblePricingExamples.push(...examples);
  }
});
