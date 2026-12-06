// @vitest-environment node
import { expect, it, vi } from "vitest";
vi.mock("@/content/catalog/services", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("@/content/catalog/services")>();
  return { ...original, visibleServices: original.services.items };
});
import CatalogCardsBlock from "@/components/features/articles/blocks/CatalogCardsBlock.astro";
import { render } from "@tests/helpers/render";

it("renders a catalog project using its native destination", async () => {
  const body = await render(CatalogCardsBlock, {
    block: { type: "catalog-cards", catalog: "project", recordIds: ["1", "2"] },
  });
  expect(body.querySelector('a[href="/projects/1/"]')).not.toBeNull();
  expect(body).toHaveTextContent("Synthetic project 1");
  expect(body).toHaveTextContent("Synthetic project 2");
  expect(
    body.querySelector('[aria-roledescription="карусель"]'),
  ).not.toBeNull();
});

it.each([
  ["service", "montazh", "TEST_NAME"],
  ["pricing", "sample", "TEST_DEMOPRICELABEL"],
  ["business-solution", "solution-0", "TEST_TITLE"],
] as const)("renders the existing %s card", async (catalog, recordId, text) => {
  const body = await render(CatalogCardsBlock, {
    block: { type: "catalog-cards", catalog, recordIds: [recordId] },
  });
  expect(body).toHaveTextContent(text);
});
