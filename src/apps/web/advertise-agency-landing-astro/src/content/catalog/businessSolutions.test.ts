import { expect, it } from "vitest";
import fixture from "@site-data/site/content/businessSolutions.json";
import { businessSolutions } from "@/content/catalog/businessSolutions";

it("preserves authored business solution copy and media", () => {
  expect(businessSolutions.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(businessSolutions.items[0]?.carousel).toEqual(
    fixture.items[0]?.carousel,
  );
  expect(businessSolutions.items[0]?.attribution).toEqual(
    fixture.items[0]?.attribution,
  );
});
