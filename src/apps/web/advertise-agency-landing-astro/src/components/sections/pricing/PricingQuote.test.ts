// @vitest-environment node
import { expect, it } from "vitest";
import PricingQuote from "@/components/sections/pricing/PricingQuote.astro";
import type { PricingPrice } from "@/types/catalog/pricing";
import { render } from "@tests/helpers/render";

const price: PricingPrice = {
  type: "exact",
  amount: 1000,
  currency: "RUB",
  context: "demo",
  asOf: null,
  conditions: "Before installation",
};

it.each([
  ["demo", null, "Demo price", null],
  ["current", null, "Ориентировочная стоимость", null],
  ["historical", "2026-10-15", "Стоимость выполненного проекта", "15.10.2026"],
] as const)("renders %s price context", async (context, asOf, label, date) => {
  const body = await render(PricingQuote, {
    price: { ...price, context, asOf },
    demoPriceLabel: "Demo price",
  });
  expect(body.querySelector(".pricing-amount")).toHaveTextContent("1 000 ₽");
  expect(body.querySelector(".pricing-context")).toHaveTextContent(label);
  expect(body.querySelector(".pricing-conditions")).toHaveTextContent(
    price.conditions,
  );
  if (date) {
    expect(body.querySelector("time")).toHaveAttribute("datetime", asOf);
    expect(body.querySelector("time")).toHaveTextContent(date);
  } else {
    expect(body.querySelector("time")).toBeNull();
  }
});
