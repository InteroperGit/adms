// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/sections/projects/ProjectsSection.astro";
import { render } from "@tests/helpers/render";
import { projectSection } from "@/content/sections/projects";

const collection = vi.hoisted(() => ({ empty: false }));

vi.mock("@/content/features/catalog/projects", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("@/content/features/catalog/projects")
    >();

  return {
    get projects() {
      return collection.empty ? [] : actual.projects;
    },
  };
});

afterEach(() => {
  collection.empty = false;
});

it("shows the first three projects with their named detail links", async () => {
  const body = await render(Component, {});
  const cards = body.querySelectorAll(".catalog-card");

  expect(getByRole(body, "heading", { level: 2 })).toBeInTheDocument();
  expect(cards.length).toBeGreaterThan(0);
  expect(cards.length).toBeLessThanOrEqual(3);
  cards.forEach((card) => {
    expect(card.querySelector(".catalog-action")?.getAttribute("href")).toMatch(
      /^\/projects\/\d+\/$/,
    );
  });
  expect(
    getByRole(body, "link", { name: projectSection.action.label }),
  ).toHaveAttribute("href", "/projects/");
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
