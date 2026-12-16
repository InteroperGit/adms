import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/pages/services.json";

const build = vi.hoisted(() => vi.fn(() => []));
vi.mock("@/content/features/catalog/services", () => ({
  buildServiceCards: build,
}));

afterEach(() => {
  vi.doUnmock("@site-data/site/content/pages/services.json");
  vi.resetModules();
  build.mockClear();
});

it("passes page card order and source to the common builder", async () => {
  const page = await import("./services");
  expect(page.servicesPage.status).toBe("draft");
  expect(page.visiblePageCatalogItems).toEqual([]);
  expect(build).toHaveBeenCalledWith(
    fixture.cards,
    "data/content/data/site/content/pages/services.json",
  );
});

it("rejects invalid page status before building cards", async () => {
  vi.doMock("@site-data/site/content/pages/services.json", () => ({
    default: { ...fixture, status: "invalid" },
  }));
  await expect(import("./services")).rejects.toThrow("Invalid content");
  expect(build).not.toHaveBeenCalled();
});
