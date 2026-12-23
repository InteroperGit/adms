// Check sitemap grouping and the visitor-visible publication boundaries.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import Page from "@/pages/sitemap.astro";
import { projectRecords } from "@/content/features/catalog/projects";
import { services } from "@/content/features/catalog/services";
import { site } from "@/content/site";
import { getVisibleProjects } from "@/validation/policies/projectPublication";
import { getVisibleServicePages } from "@/validation/policies/servicePublication";

it("renders the configured primary navigation and published services", async () => {
  const body = await render(Page);
  const primary = body.querySelector("#sitemap-primary-heading")?.parentElement;
  const servicesGroup = body.querySelector(
    "#sitemap-services-heading",
  )?.parentElement;
  const projectsGroup = body.querySelector(
    "#sitemap-projects-heading",
  )?.parentElement;
  const legalGroup = body.querySelector(
    "#sitemap-legal-heading",
  )?.parentElement;

  expect(primary).not.toBeNull();
  expect(servicesGroup).not.toBeNull();
  expect(projectsGroup).not.toBeNull();
  expect(legalGroup).not.toBeNull();
  expect(primary?.querySelector('a[href="/"]')).toHaveTextContent("Главная");
  for (const item of site.menu) {
    const href = item.href === "/#contacts" ? "/contacts" : item.href;
    expect(primary?.querySelector(`a[href="${href}"]`)).toHaveTextContent(
      item.label,
    );
  }
  expect(servicesGroup?.querySelector('a[href="/services/"]')).toBeNull();
  expect(projectsGroup?.querySelector('a[href="/projects/"]')).toBeNull();
  expect(servicesGroup?.querySelectorAll("li")).toHaveLength(
    getVisibleServicePages(services, "production").length,
  );
  expect(body.querySelector(".sitemap-groups")?.children).toHaveLength(4);
  expect(body.querySelector(".sitemap-page")).toBeInTheDocument();
});

it("renders only the first configured page of published projects", async () => {
  const body = await render(Page);
  const links = [
    ...(body.querySelector("[data-project-links]")?.querySelectorAll("a") ??
      []),
  ];
  const published = getVisibleProjects(projectRecords, "production");

  expect(links).toHaveLength(
    Math.min(published.length, site.sitemap.itemsPerGroup),
  );
  expect(links.map((link) => link.getAttribute("href"))).toEqual(
    published
      .slice(0, site.sitemap.itemsPerGroup)
      .map((project) => `/projects/${project.id}/`),
  );
  if (published.length > site.sitemap.itemsPerGroup) {
    expect(body.querySelector("[data-project-next]")).toHaveAttribute(
      "href",
      "/sitemap/?projects=2",
    );
  } else {
    expect(body.querySelector("[data-project-pagination-nav]")).toBeNull();
  }
});
