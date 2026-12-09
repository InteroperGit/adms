// Preserve draft guidance; its caller checks publication.
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import {
  productionAndGuarantees,
  productionAndGuaranteesContent,
} from "@/content/sections/productionAndGuarantees";

const fixture = JSON.parse(
  await readFile(
    resolve(
      "tests/fixtures/content/site/data/" + "productionAndGuarantees.json",
    ),
    "utf8",
  ),
) as typeof productionAndGuarantees;

afterEach(() => {
  vi.doUnmock("@site-data/site/data/productionAndGuarantees.json");
  vi.doUnmock("@site-data/site/content/sections/productionAndGuarantees.json");
  vi.resetModules();
});

it("rejects missing interface text in the content file", async () => {
  vi.resetModules();
  vi.doMock(
    "@site-data/site/content/sections/productionAndGuarantees.json",
    () => ({
      default: { ...productionAndGuaranteesContent, ariaLabel: "" },
    }),
  );

  await expect(
    import("@/content/sections/productionAndGuarantees"),
  ).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/" +
      "productionAndGuarantees.json",
  );
});

it("exports authored item IDs, order and optional empty photos", () => {
  expect(productionAndGuarantees.productionOperations).toEqual(
    fixture.productionOperations,
  );
  expect(productionAndGuarantees.materials.map(({ id }) => id)).toEqual(
    fixture.materials.map(({ id }) => id),
  );
  expect(productionAndGuarantees.photos).toEqual([]);
  expect(productionAndGuarantees.warrantyTerms[0]).toEqual(
    fixture.warrantyTerms[0],
  );
});

it("rejects a warranty missing required content", async () => {
  const warrantyTerms = fixture.warrantyTerms.map((term, index) => {
    if (index !== 0) {
      return term;
    }

    const { coverage: _coverage, ...missingCoverage } = term;
    return missingCoverage;
  });
  vi.resetModules();
  vi.doMock("@site-data/site/data/productionAndGuarantees.json", () => ({
    default: { ...fixture, warrantyTerms },
  }));

  await expect(
    import("@/content/sections/productionAndGuarantees"),
  ).rejects.toThrow(
    "Invalid content in data/content/data/site/data/" +
      "productionAndGuarantees.json",
  );
});

it("rejects an unsupported warranty source type", async () => {
  const warrantyTerms = fixture.warrantyTerms.map((term, index) =>
    index === 0 ? { ...term, sourceType: "unknown" } : term,
  );
  vi.resetModules();
  vi.doMock("@site-data/site/data/productionAndGuarantees.json", () => ({
    default: { ...fixture, warrantyTerms },
  }));

  await expect(
    import("@/content/sections/productionAndGuarantees"),
  ).rejects.toThrow(
    "Invalid content in data/content/data/site/data/" +
      "productionAndGuarantees.json",
  );
});
