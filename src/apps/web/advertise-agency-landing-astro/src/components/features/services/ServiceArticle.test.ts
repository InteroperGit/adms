// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/features/services/ServiceArticle.astro";
import { siteSettings } from "@/content/settings/site";
import { render } from "@tests/helpers/render";

it("renders service breadcrumbs, title, disclosure, and article blocks", async () => {
  const body = await render(Component, { serviceId: "svetovye-bukvy" });
  expect(Component).toBeDefined();
  const heading = getByRole(body, "heading", { level: 1 });
  expect(heading).toHaveClass("text-article-title");
  expect(body.querySelector('[aria-current="page"]')).toHaveTextContent(
    heading.textContent ?? "",
  );
  expect(body.querySelector("nav a[href='/']")).toHaveTextContent("Главная");
  expect(body.querySelector("nav a[href='/services/']")).toHaveTextContent(
    "TEST_ARTICLE_BREADCRUMB_SERVICES",
  );
  expect(body.querySelector(".service-draft")).toBeInTheDocument();
  expect(body.querySelector(".content-block")).toBeInTheDocument();
  expect(body.querySelector(".service-actions")).toBeNull();
  expect(body.querySelector(".service-draft")).toHaveTextContent(
    "TEST_ARTICLEDRAFTNOTICE",
  );
});

it("fails the render for an unknown service identifier", async () => {
  await expect(
    render(Component, { serviceId: "missing-service" }),
  ).rejects.toThrow("Unknown service: missing-service");
});

it("uses configured breadcrumb destinations", async () => {
  const original = siteSettings.breadcrumbs.services.href;
  siteSettings.breadcrumbs.services.href = "/custom-services/";
  try {
    const body = await render(Component, { serviceId: "svetovye-bukvy" });
    expect(
      body.querySelector("nav a[href='/custom-services/']"),
    ).toHaveTextContent(siteSettings.breadcrumbs.services.label);
  } finally {
    siteSettings.breadcrumbs.services.href = original;
  }
});

it("reports a missing breadcrumb while rendering", async () => {
  const original = siteSettings.breadcrumbs.services;
  delete siteSettings.breadcrumbs.services;
  try {
    await expect(
      render(Component, { serviceId: "svetovye-bukvy" }),
    ).rejects.toThrow('Missing breadcrumb "services"');
  } finally {
    siteSettings.breadcrumbs.services = original;
  }
});
