// @vitest-environment node
import { expect, it } from "vitest";
import { provenance } from "@/validation/core/provenance";

it("accepts valid provenance with real calendar dates", () => {
  expect(
    provenance.safeParse({
      source: "Editorial source",
      approvedBy: "Reviewer",
      approvedAt: "2024-02-29",
    }).success,
  ).toBe(true);
});

it.each(["2025-02-29", "2026-02-30", "2026-13-01", "yesterday"])(
  "rejects invalid approval date %s",
  (approvedAt) => {
    expect(
      provenance.safeParse({
        source: "Editorial source",
        approvedBy: "Reviewer",
        approvedAt,
      }).success,
    ).toBe(false);
  },
);
