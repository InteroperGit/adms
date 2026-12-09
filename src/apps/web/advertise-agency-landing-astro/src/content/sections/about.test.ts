// The about export preserves its versioned fixture content.
import { expect, it } from "vitest";
import fixture from "@site-data/site/content/sections/about.json";
import company from "@site-data/site/data/company.json";
import { about } from "@/content/sections/about";

it("exports the authored descriptions, stats and icon", () => {
  expect(about).toEqual({ ...fixture, stats: company.stats });
  expect(about.description1).toBe(fixture.description1);
  expect(about.description2).toBe(fixture.description2);
  expect(about.stats).toEqual(company.stats);
  expect(about.icon).toBe(fixture.icon);
});
