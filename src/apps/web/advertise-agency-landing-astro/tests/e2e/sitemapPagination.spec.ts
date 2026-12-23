import { expect, test } from "@tests/e2e/fixtures";

test("project pages load directly and preserve other sitemap groups", async ({
  page,
}) => {
  await page.goto("/sitemap/");

  const projects = page.locator("[data-project-links]");
  const services = page.locator("#sitemap-services-heading + ul");
  const primary = page.locator("#sitemap-primary-heading + ul");
  const serviceHrefs = await services
    .locator("a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  const primaryHrefs = await primary
    .locator("a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));

  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-1/",
  );
  await page.goto("/sitemap/?projects=2");
  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(services.locator("a")).toHaveCount(serviceHrefs.length);
  await expect(primary.locator("a")).toHaveCount(primaryHrefs.length);
  expect(
    await services
      .locator("a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual(serviceHrefs);
  expect(
    await primary
      .locator("a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual(primaryHrefs);
  await expect(page).toHaveURL(/\?projects=2$/);
});

test("project pagination links support browser back and forward", async ({
  page,
}) => {
  await page.goto("/sitemap/?projects=2");
  const projects = page.locator("[data-project-links]");

  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await page.getByRole("link", { name: "Еще" }).click();
  await expect(page).toHaveURL(/\?projects=3$/);
  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-3/",
  );

  await page.goBack();
  await expect(page).toHaveURL(/\?projects=2$/);
  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );

  await page.goForward();
  await expect(page).toHaveURL(/\?projects=3$/);
  await expect(projects.locator("a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-3/",
  );
});

test("failed project page fetch reports an error and keeps first-page links", async ({
  page,
}) => {
  await page.route("**/sitemap-data/projects/2.json", (route) => route.abort());
  await page.goto("/sitemap/?projects=2");

  await expect(page.locator("[data-project-pagination-status]")).toHaveText(
    "Не удалось загрузить эту часть списка проектов.",
  );
  await expect(page.locator("[data-project-links] a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-1/",
  );
});

test("out-of-range project query selects the last generated page", async ({
  page,
}) => {
  await page.goto("/sitemap/?projects=99");

  await expect(page).toHaveURL(/\?projects=3$/);
  await expect(page.locator("[data-project-links] a")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-3/",
  );
});
