import { expect, it } from "vitest";
import fixture from "@site-data/site/content/pages/notFound.json";
import { notFound } from "./notFound";

it("loads validated 404 content", () => {
  expect(notFound).toEqual(fixture);
});
