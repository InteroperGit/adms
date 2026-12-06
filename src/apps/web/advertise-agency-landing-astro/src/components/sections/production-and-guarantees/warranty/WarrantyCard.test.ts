// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/warranty/WarrantyCard.astro";
import {
  productionAndGuarantees,
  productionAndGuaranteesContent,
} from "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("renders warranty periods, conditions and claim route", async () => {
  const term = productionAndGuarantees.warrantyTerms[0];
  const body = await render(Component, {
    content: productionAndGuaranteesContent.warranty,
    term,
  });
  const card = body.querySelector(":scope > article");

  expect(card).toHaveClass("card-surface", "warranty-card");
  expect(card).toHaveAttribute("tabindex", "0");
  expect(card?.querySelector("h4")).toHaveTextContent(term.title);
  expect(body.querySelector("dl")).toHaveTextContent(term.duration);
  expect(body.querySelectorAll("h5")).toHaveLength(2);
  expect(body.querySelector(".warranty-claim")).toHaveTextContent(
    term.claimRoute,
  );
});
