import { expect, test } from "./fixtures";

const development = process.env.E2E_DEVELOPMENT_MODE === "1";

test("keeps published projects visible in both site modes", async ({
  page,
  request,
}) => {
  await page.goto("/projects/");
  await expect(
    page.locator('[data-project-link][href="/projects/synthetic-project-1/"]'),
  ).toBeVisible();
  await page.goto("/projects/synthetic-project-1/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator("article:has(.project-detail)")).toBeVisible();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(
    "<loc>https://agency.example/projects/synthetic-project-1/</loc>",
  );
});

test("shows draft projects only in development mode", async ({ page }) => {
  await page.goto("/projects/");
  const draftLink = page.locator(
    '[data-project-link][href="/projects/synthetic-project-4/"]',
  );
  if (development) {
    await page.goto("/");
    await expect(draftLink).toBeVisible();
    await page.goto("/projects/?q=Synthetic%20draft");
    await expect(draftLink).toBeVisible();
    await page.goto("/projects/synthetic-project-4/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const article = page.locator("article:has(.project-detail)");
    await expect(article).toBeVisible();
    await expect(article.locator("form")).toBeVisible();
    await expect(article.locator("form")).toHaveAttribute(
      "data-enabled",
      "false",
    );
    const sitemap = await page.request.get("/sitemap.xml");
    expect(await sitemap.text()).not.toContain(
      "<loc>https://agency.example/projects/synthetic-project-4/</loc>",
    );
    return;
  }
  await expect(draftLink).toHaveCount(0);
  const response = await page.goto("/projects/synthetic-project-4/");
  expect(response?.status()).toBe(404);
});

test("draft gallery does not remove a published project from indexing", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-3/");
  await expect(page.locator("article:has(.project-detail)")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  const sitemap = await page.request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain(
    "<loc>https://agency.example/projects/synthetic-project-3/</loc>",
  );
});
