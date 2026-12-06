import orderingProcessFixture from "@site-data/contracts/orderingProcess.json";
// @vitest-environment node
// Boundary tests for the five-step ordering process contract.
import { expect, it } from "vitest";

import { expectContentContract } from "../../../tests/helpers/contentContract";
import { orderingProcessSchema } from "@/validation/sections/orderingProcess";

it("enforces the ordering-process root contract", () => {
  expectContentContract(orderingProcessSchema, orderingProcessFixture);
});

it("parses the versioned five-step fixture", () => {
  expect(
    orderingProcessSchema.parse(orderingProcessFixture).steps,
  ).toHaveLength(5);
});

it("requires approval evidence when copy is approved", () => {
  const source = structuredClone(orderingProcessFixture);
  source.copyApproved = true;
  source.approvalSource = null;
  expect(orderingProcessSchema.safeParse(source).success).toBe(false);
});

it("rejects wrong step counts, duplicates and malformed media", () => {
  const source = structuredClone(orderingProcessFixture);
  source.steps.pop();
  expect(orderingProcessSchema.safeParse(source).success).toBe(false);
  const duplicate = structuredClone(orderingProcessFixture);
  duplicate.steps[1].id = duplicate.steps[0].id;
  expect(orderingProcessSchema.safeParse(duplicate).success).toBe(false);
  const invalid = structuredClone(orderingProcessFixture);
  invalid.steps[0].icon = "javascript:alert(1)";
  expect(orderingProcessSchema.safeParse(invalid).success).toBe(false);
});
