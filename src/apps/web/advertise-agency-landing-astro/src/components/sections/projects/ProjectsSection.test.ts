// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/sections/projects/ProjectsSection.astro";
import { render } from "@tests/helpers/render";
import { projectSection } from "@/content/sections/projects";

const collection = vi.hoisted(() => ({ empty: false }));
const mode = vi.hoisted(() => ({ value: "development" }));

vi.mock("@/content/features/catalog/projects", () => {
  const projects = Array.from({ length: 4 }, (_, index) => ({
    id: `synthetic-project-${index + 1}`,
    status: "published" as const,
    title: `Synthetic project ${index + 1}`,
    client: "Synthetic client",
    description: "Synthetic project description",
    category: "sample",
    article: {
      title: "Synthetic project",
      description: "Synthetic project description",
      status: "published" as const,
      content: [],
    },
  }));

  return {
    get projects() {
      return collection.empty ? [] : projects;
    },
  };
});

vi.mock("@/content/settings/siteMode", () => ({
  get siteMode() {
    return mode.value;
  },
}));

afterEach(() => {
  collection.empty = false;
  mode.value = "development";
});

it("shows the first three projects with their named detail links", async () => {
  mode.value = "production";
  const body = await render(Component, {});
  const cards = body.querySelectorAll(".catalog-card");

  expect(getByRole(body, "heading", { level: 2 })).toBeInTheDocument();
  expect(cards.length).toBeGreaterThan(0);
  expect(cards.length).toBeLessThanOrEqual(3);
  cards.forEach((card) => {
    expect(card.querySelector(".catalog-action")?.getAttribute("href")).toMatch(
      /^\/projects\/synthetic-project-\d+\/$/,
    );
  });
  expect(
    getByRole(body, "link", { name: projectSection.action.label }),
  ).toHaveAttribute("href", "/projects/");
});

it("shows the complete project collection in development", async () => {
  const body = await render(Component, {});

  expect(body.querySelectorAll(".catalog-card")).toHaveLength(4);
});

it("keeps the homepage catalogue concise in production", async () => {
  mode.value = "production";
  const body = await render(Component, {});

  expect(body.querySelectorAll(".catalog-card")).toHaveLength(3);
});

it("handles an empty project collection", async () => {
  collection.empty = true;
  const body = await render(Component, {});
  const section = body.querySelector("section#projects")!;

  expect(section).toHaveTextContent("Кейсы пока не опубликованы.");
  expect(section.querySelector(".grid")).toBeNull();
  expect(section.querySelector('a[href="/projects/"]')).toBeInTheDocument();
});

it("styles the catalogue link as a large CTA", async () => {
  const body = await render(Component, {});
  const link = body.querySelector('a[href="/projects/"]');

  expect(link).toHaveClass("site-button--cta", "site-button--lg");
});
