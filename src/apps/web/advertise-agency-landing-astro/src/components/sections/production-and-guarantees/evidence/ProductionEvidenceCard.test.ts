// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.astro";
import { productionAndGuarantees } from "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("keeps evidence visible with a keyboard focus target", async () => {
  const item = productionAndGuarantees.productionOperations[0];
  const body = await render(Component, { item });
  const card = body.querySelector(":scope > article");

  expect(card).toHaveClass("card-surface", "production-card");
  expect(card).toHaveAttribute("tabindex", "0");
  expect(card).toHaveAccessibleName(item.title);
  expect(body.querySelector("h4")).toHaveTextContent(item.title);
  expect(body.querySelector(".production-evidence")).toHaveTextContent(
    item.evidence,
  );
});
