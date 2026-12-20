// @vitest-environment node
import { expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
vi.mock("@/content/features/catalog/projects", () => {
  const projects = [1, 2].map((id) => ({
    id: `synthetic-project-${id}`,
    status: "published",
    title: `Synthetic project ${id}`,
    client: "Synthetic client",
    description: "Synthetic project description",
    category: "sample",
    article: {
      title: `Synthetic project ${id}`,
      description: "Synthetic project description",
      status: "published",
      content: [],
    },
  }));
  return { projectRecords: projects, projects };
});
vi.mock("@/content/features/catalog/services", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("@/content/features/catalog/services")
    >();
  const noHref = {
    ...original.services.items[0],
    id: "no-href",
    href: undefined,
  };
  return {
    ...original,
    services: {
      ...original.services,
      items: [...original.services.items, noHref],
    },
    visibleServices: [...original.services.items, noHref],
  };
});
import CatalogCardsBlock from "@/components/features/articles/blocks/CatalogCardsBlock.astro";
import { render } from "@tests/helpers/render";

it("renders a catalog project using its native destination", async () => {
  const body = await render(CatalogCardsBlock, {
    block: {
      type: "catalog-cards",
      status: "published" as const,
      catalog: "project",
      recordIds: ["synthetic-project-1", "synthetic-project-2"],
    },
  });
  expect(
    body.querySelector('a[href="/projects/synthetic-project-1/"]'),
  ).not.toBeNull();
  expect(body).toHaveTextContent("Synthetic project 1");
  expect(body).toHaveTextContent("Synthetic project 2");
  expect(
    body.querySelector('[aria-roledescription="карусель"]'),
  ).not.toBeNull();
});

it.each([
  ["service", "montazh", "TEST_NAME_MONTAZH"],
  ["pricing", "sample", "TEST_DEMOPRICELABEL"],
  ["businessSolution", "solution-0", "TEST_TITLE"],
] as const)("renders the existing %s card", async (catalog, recordId, text) => {
  const body = await render(CatalogCardsBlock, {
    block: {
      type: "catalog-cards",
      status: "published" as const,
      catalog,
      recordIds: [recordId],
    },
  });
  expect(body).toHaveTextContent(text);
});

it("renders service details and an action for linked records", async () => {
  const body = await render(CatalogCardsBlock, {
    block: {
      type: "catalog-cards",
      status: "published" as const,
      catalog: "service",
      recordIds: ["montazh"],
    },
  });
  expect(body).toHaveTextContent("TEST_DESCRIPTION_MONTAZH");
  const link = getByRole(body, "link", {
    name: "Подробнее об услуге: TEST_NAME_MONTAZH",
  });
  expect(link).toHaveAttribute("href", "/services/montazh/");
  expect(link).toHaveTextContent("Подробнее");
});

it("omits the action for a service without href", async () => {
  const body = await render(CatalogCardsBlock, {
    block: {
      type: "catalog-cards",
      status: "published" as const,
      catalog: "service",
      recordIds: ["no-href"],
    },
  });
  expect(body.querySelector(".action")).toBeNull();
});
