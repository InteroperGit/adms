import { describe, expect, it } from "vitest";
import fixture from "@site-data/site/content/pages/notFound.json";
import { parseContent } from "@/validation/core/parseContent";
import { notFoundSchema } from "./notFound";

describe("notFoundSchema", () => {
  it("accepts the fixture", () => {
    expect(notFoundSchema.parse(fixture)).toEqual(fixture);
  });

  it("rejects missing, empty, and extra fields with the source path", () => {
    for (const value of [
      { ...fixture, title: undefined },
      { ...fixture, heading: " " },
      { ...fixture, extra: true },
      { ...fixture, navigation: { ...fixture.navigation, extra: true } },
    ]) {
      expect(() =>
        parseContent(notFoundSchema, value, "site/content/pages/notFound.json"),
      ).toThrow("site/content/pages/notFound.json");
    }
  });
});
