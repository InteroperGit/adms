import type { PricingExample, PricingPrice } from "@/types/catalog/pricing";

/** Agency publication always excludes fictional amounts, even after edits. */
export function getPublishedPricingExamples(
  items: PricingExample[],
  copyApproved: boolean,
) {
  if (!copyApproved) {
    return [];
  }
  return items.filter(
    (item) =>
      item.price.context !== "demo" &&
      item.approval.specifications &&
      item.approval.copy &&
      item.approval.price &&
      item.image?.approved,
  );
}

/** Show labeled demo entries alongside approved prices in either mode. */
export function getVisiblePricingExamples(
  items: PricingExample[],
  copyApproved: boolean,
) {
  const published = new Set(getPublishedPricingExamples(items, copyApproved));
  return items.filter(
    (item) =>
      published.has(item) || (item.price.context === "demo" && item.image),
  );
}

const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Format amounts only; callers display context/conditions beside the price. */
export function formatPricingPrice(price: PricingPrice): string {
  if (price.type === "exact") {
    return rubles.format(price.amount);
  }
  return `${rubles.format(price.min)} – ${rubles.format(price.max)}`;
}
