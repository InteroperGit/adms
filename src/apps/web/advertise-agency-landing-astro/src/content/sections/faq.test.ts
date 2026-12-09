// Validate both FAQ files and their source-aware errors.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/data/faq.json";
import { faq, faqContent } from "@/content/sections/faq";

afterEach(() => {
  vi.doUnmock("@site-data/site/data/faq.json");
  vi.doUnmock("@site-data/site/content/sections/faq.json");
  vi.resetModules();
});

it("exports normalized questions in authored order", () => {
  expect(faq.map(({ id }) => id)).toEqual(fixture.map(({ id }) => id));
  expect(faq[0].answer).toBe(fixture[0].answer.join(" "));
  expect(faqContent.approval.state).toBe("draft");
});

it.each([
  ["@site-data/site/data/faq.json", [], "site/data/faq.json"],
  [
    "@site-data/site/content/sections/faq.json",
    {},
    "site/content/sections/faq.json",
  ],
])("reports the invalid source %s", async (path, value, source) => {
  vi.resetModules();
  vi.doMock(path, () => ({ default: value }));
  await expect(import("@/content/sections/faq")).rejects.toThrow(source);
});
