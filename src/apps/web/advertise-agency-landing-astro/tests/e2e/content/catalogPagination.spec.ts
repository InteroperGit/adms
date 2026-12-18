// Browser contracts for catalog pagination links and history.
import { expect, test } from "@tests/e2e/fixtures";

test("pagination links navigate, reload and select the current page", async ({
  page,
}) => {
  await page.goto("/projects/");

  const pagination = page.locator("[data-catalog-pagination]");
  const visibleLinks = page.locator(
    "[data-catalog-item]:visible [data-project-link]",
  );

  await pagination.getByRole("link", { name: "Страница 2" }).click();
  await expect
    .poll(() => new URL(page.url()).pathname)
    .toBe("/projects/page/2/");
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(
    pagination.getByRole("link", { name: "Страница 2" }),
  ).toHaveAttribute("aria-current", "page");

  await page.reload();
  await expect
    .poll(() => new URL(page.url()).pathname)
    .toBe("/projects/page/2/");
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );

  await page.goto("/projects/page/3/");
  await expect
    .poll(() => new URL(page.url()).pathname)
    .toBe("/projects/page/3/");
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-3/",
  );
  await expect(
    page
      .locator("[data-catalog-pagination]")
      .getByRole("link", { name: "Последняя страница" }),
  ).toHaveAttribute("aria-current", "page");
});

test("pagination boundaries expose disabled direction controls", async ({
  page,
}) => {
  await page.goto("/projects/");

  const pagination = page.locator("[data-catalog-pagination]");
  const previous = pagination.getByRole("link", { name: "Назад" });
  const next = pagination.getByRole("link", { name: "Вперёд" });

  await expect(previous).toHaveAttribute("aria-disabled", "true");
  await expect(previous).toHaveAttribute("tabindex", "-1");
  await expect(next).not.toHaveAttribute("aria-disabled", "true");
  await expect(next).not.toHaveAttribute("tabindex", "-1");

  await page.goto("/projects/page/3/");
  const lastPagination = page.locator("[data-catalog-pagination]");
  const lastPrevious = lastPagination.getByRole("link", {
    name: "Назад",
  });
  const lastNext = lastPagination.getByRole("link", { name: "Вперёд" });

  await expect(lastPrevious).not.toHaveAttribute("aria-disabled", "true");
  await expect(lastNext).toHaveAttribute("aria-disabled", "true");
  await expect(lastNext).toHaveAttribute("tabindex", "-1");
});

test("legacy page queries retain the first static page", async ({ page }) => {
  await page.goto("/projects/?page=3");
  await expect(
    page.locator("[data-catalog-item]:visible [data-project-link]"),
  ).toHaveAttribute("href", "/projects/synthetic-project-1/");
  await expect(page.locator('[data-catalog-page="1"]')).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("keyboard pagination moves focus to the result grid", async ({
  page,
  browserName,
}) => {
  await page.goto("/projects/");
  const pagination = page.locator("[data-catalog-pagination]");
  const pageTwo = pagination.getByRole("link", { name: "Страница 2" });
  const first = pagination.getByRole("link", { name: "Первая страница" });
  // Windows WebKit skips native links in its default Tab sequence.
  if (browserName === "webkit") {
    await pageTwo.focus();
  } else {
    await first.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(
      pagination.getByRole("link", { name: "Назад" }),
    ).not.toBeFocused();
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();
    await page.keyboard.press("Tab");
  }
  await expect(pageTwo).toBeFocused();
  await expect(pageTwo).toHaveCSS("outline-width", "2px");
  await expect(pageTwo).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/projects\/page\/2\//);
  await expect(page.locator("#catalog-results")).toBeFocused();
});

test("pagination changes layout at the site viewport boundaries", async ({
  page,
}) => {
  await page.goto("/projects/page/2/");
  const pagination = page.locator("[data-catalog-pagination]");
  const count = pagination.locator("[data-catalog-page-count]");
  const window = pagination.locator("[data-catalog-pages]");
  const previous = pagination.getByRole("link", { name: "Назад" });
  const next = pagination.getByRole("link", { name: "Вперёд" });
  const label = previous.getByText("Назад", { exact: true });

  for (const width of [320, 834, 835, 1023, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    if (width < 835) {
      await expect(count).toBeVisible();
      await expect(count).toHaveText("2 из 3");
      await expect(window).toBeHidden();
    } else {
      await expect(count).toBeHidden();
      await expect(window.getByRole("link")).toHaveCount(3);
      await expect(
        window.getByRole("link", { name: "Страница 2" }),
      ).toBeVisible();
    }
    if (width < 1024) {
      await expect(label).toBeHidden();
      await expect(previous).toHaveCSS("width", "48px");
      await expect(next).toHaveCSS("width", "48px");
    } else {
      await expect(label).toBeVisible();
    }
    await expect(previous).toHaveCSS("height", "48px");
    await expect(previous).toHaveCSS("border-radius", "12px");
    await expect(pagination).toHaveCSS("gap", "8px");
  }
});

test.describe("static catalog pagination", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps native page links in the compact view", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 850 });
    await page.goto("/projects/");
    const pagination = page.locator("[data-catalog-pagination]");
    const visible = page.locator(
      "[data-catalog-item]:visible [data-project-link]",
    );
    await expect(visible).toHaveCount(1);
    await expect(visible).toHaveAttribute(
      "href",
      "/projects/synthetic-project-1/",
    );
    const previous = pagination.getByRole("link", { name: "Назад" });
    await expect(previous).not.toHaveAttribute("href");
    await pagination.getByRole("link", { name: "Вперёд" }).click();
    await expect(page).toHaveURL(/\/projects\/page\/2\//);
    await expect(visible).toHaveCount(1);
    await expect(visible).toHaveAttribute(
      "href",
      "/projects/synthetic-project-2/",
    );
    await expect(pagination.locator('[aria-current="page"]')).toHaveText("2");
    await expect(pagination.locator("[data-catalog-page-count]")).toBeVisible();
    await expect(pagination.locator("[data-catalog-page-count]")).toHaveText(
      "2 из 3",
    );
    await previous.click();
    await expect(page).toHaveURL(/\/projects\/$/);
    await expect(visible).toHaveAttribute(
      "href",
      "/projects/synthetic-project-1/",
    );

    await page.goto("/projects/page/3/");
    await expect(visible).toHaveCount(1);
    await expect(visible).toHaveAttribute(
      "href",
      "/projects/synthetic-project-3/",
    );
    await expect(pagination.locator('[aria-current="page"]')).toHaveText("3");
    await previous.click();
    await expect(page).toHaveURL(/\/projects\/page\/2\//);
    await expect(visible).toHaveAttribute(
      "href",
      "/projects/synthetic-project-2/",
    );
  });
});

test("category pagination preserves state through history navigation", async ({
  page,
}) => {
  await page.goto("/projects/?category=sample");

  const pagination = page.locator("[data-catalog-pagination]");
  const visibleLinks = page.locator(
    "[data-catalog-item]:visible [data-project-link]",
  );

  await pagination.getByRole("link", { name: "Последняя страница" }).click();
  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [url.pathname, url.searchParams.get("category")];
    })
    .toEqual(["/projects/page/2/", "sample"]);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );

  await page.goBack();
  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [url.pathname, url.searchParams.get("category")];
    })
    .toEqual(["/projects/", "sample"]);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-1/",
  );

  await page.goForward();
  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [url.pathname, url.searchParams.get("category")];
    })
    .toEqual(["/projects/page/2/", "sample"]);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
});

test("a one-result search resets the current pagination route", async ({
  page,
}) => {
  await page.goto("/projects/page/2/");

  const search = page.locator('[data-catalog-controls] input[type="search"]');
  const pagination = page.locator("[data-catalog-pagination]");
  const visibleLinks = page.locator(
    "[data-catalog-item]:visible [data-project-link]",
  );

  await search.fill("Synthetic project 2");
  await expect(visibleLinks).toHaveCount(1);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect.poll(() => new URL(page.url()).pathname).toBe("/projects/");
  await expect
    .poll(() => new URL(page.url()).searchParams.get("q"))
    .toBe("Synthetic project 2");
  await expect(pagination).toBeHidden();
});
