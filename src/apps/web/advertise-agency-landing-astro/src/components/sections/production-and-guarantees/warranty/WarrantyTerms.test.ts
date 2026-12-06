// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/warranty/WarrantyTerms.astro";
import {
  productionAndGuarantees,
  productionAndGuaranteesContent,
} from "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("omits empty warranty groups and renders supplied terms", async () => {
  const empty = await render(Component, {
    content: productionAndGuaranteesContent.warranty,
    terms: [],
  });
  const term = {
    ...productionAndGuarantees.warrantyTerms[0],
    approval: "approved" as const,
  };
  const populated = await render(Component, {
    content: productionAndGuaranteesContent.warranty,
    terms: [term],
  });

  expect(empty.querySelector(".warranty-group")).toBeNull();
  expect(populated.querySelector("#warranty-heading")).toHaveTextContent(
    productionAndGuaranteesContent.warranty.title,
  );
  expect(populated.querySelector(".warranty-card")).toBeInTheDocument();
});
