// Preserve editorial steps without approval claims.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/orderingProcess.json";
import { orderingProcess } from "@/content/sections/orderingProcess";

afterEach(() => {
  vi.doUnmock("@site-data/site/content/sections/orderingProcess.json");
  vi.resetModules();
});

it("exports step IDs and authored order with nullable approval source", () => {
  expect(orderingProcess.steps.map(({ id }) => id)).toEqual(
    fixture.steps.map(({ id }) => id),
  );
  expect(orderingProcess.steps[0]).toEqual(fixture.steps[0]);
  expect(orderingProcess.copyApproved).toBe(false);
  expect(orderingProcess.approvalSource).toBeNull();
});

it("rejects a step missing required description", async () => {
  const steps = fixture.steps.map((step, index) => {
    if (index !== 0) {
      return step;
    }

    const { description: _description, ...missingDescription } = step;
    return missingDescription;
  });
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/orderingProcess.json", () => ({
    default: { ...fixture, steps },
  }));

  await expect(import("@/content/sections/orderingProcess")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/orderingProcess.json",
  );
});

it("rejects a malformed step ID at the export boundary", async () => {
  const steps = fixture.steps.map((step, index) =>
    index === 0 ? { ...step, id: "INVALID ID" } : step,
  );
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/orderingProcess.json", () => ({
    default: { ...fixture, steps },
  }));

  await expect(import("@/content/sections/orderingProcess")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/orderingProcess.json",
  );
});
