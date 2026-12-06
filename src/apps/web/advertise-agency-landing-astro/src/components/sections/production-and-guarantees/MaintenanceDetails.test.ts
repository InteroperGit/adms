// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/production-and-guarantees/MaintenanceDetails.astro";
import {
  productionAndGuarantees,
  productionAndGuaranteesContent,
} from "@/content/sections/productionAndGuarantees";
import { render } from "@tests/helpers/render";

it("renders scope, customer duties and service route", async () => {
  const body = await render(Component, {
    maintenance: productionAndGuarantees.maintenance,
    content: productionAndGuaranteesContent.maintenance,
  });

  expect(body.querySelector("h3")).toHaveTextContent(
    productionAndGuaranteesContent.maintenance.title,
  );
  expect(body).toHaveTextContent(productionAndGuarantees.maintenance.scope[0]);
  expect(body).toHaveTextContent(
    productionAndGuarantees.maintenance.customerResponsibilities[0],
  );
  expect(body).toHaveTextContent(
    productionAndGuarantees.maintenance.requestRoute,
  );
});
