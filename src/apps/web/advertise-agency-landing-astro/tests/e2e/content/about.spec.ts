import { expect, test } from "@tests/e2e/fixtures";

test("About page presents its content and project cards", async ({ page }) => {
  await page.goto("/about/");

  const article = page.locator("main article");
  await expect(article.getByRole("heading", { level: 1 })).toHaveText(
    "About fixture",
  );
  await expect(
    article.getByRole("heading", { name: "About fixture content" }),
  ).toBeVisible();
  await expect(
    article.getByRole("link", { name: "Discuss project" }),
  ).toHaveAttribute("href", "/#order-inquiry");
  const projectCards = article.locator(".catalog-card");
  if (process.env.E2E_DEVELOPMENT_MODE === "1") {
    await expect(projectCards).toHaveCount(2);
  } else {
    await expect(projectCards).toHaveCount(1);
    await expect(projectCards.first()).toContainText("Synthetic project 1");
  }
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("About page remains readable and its CTA remains a native link", async ({
    page,
  }) => {
    await page.goto("/about/");
    await expect(page.locator("main h1")).toHaveText("About fixture");
    await expect(
      page.getByRole("link", { name: "Discuss project" }),
    ).toHaveAttribute("href", "/#order-inquiry");
  });
});
