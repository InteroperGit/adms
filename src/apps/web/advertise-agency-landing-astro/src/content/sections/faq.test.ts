// The FAQ export joins answer lines while preserving authored question order.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/faq.json";
import { faq } from "@/content/sections/faq";

afterEach(() => {
  vi.doUnmock("@site-data/site/content/faq.json");
  vi.resetModules();
});

it("exports normalized FAQ copy in authored order", () => {
  expect(faq.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(faq.items[0].answer).toBe(fixture.items[0].answer.join(" "));
  expect(faq.approval.state).toBe("draft");
});

it("rejects an empty FAQ list at the export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/faq.json", () => ({
    default: { ...fixture, items: [] },
  }));

  await expect(import("@/content/sections/faq")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/faq.json",
  );
});
