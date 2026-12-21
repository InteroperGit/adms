// Browser contracts for catalog search, filtering and pagination.
import { expect, test } from "@tests/e2e/fixtures";

for (const colorScheme of ["light", "dark"] as const) {
  test(`catalog card hover and focus in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "no-preference" });
    await page.goto("/projects/");
    await page
      .locator("#cookie-banner [data-cookie-choice='accepted']")
      .click();
    const card = page.locator("article.catalog-card").first();
    const link = card.getByRole("link").first();
    const resting = await card.evaluate((element) => {
      const { backgroundColor, borderTopColor, boxShadow, transform } =
        getComputedStyle(element);
      return { backgroundColor, borderTopColor, boxShadow, transform };
    });

    await card.hover();
    await expect(card).toHaveCSS("transform", /matrix\(.*-2\)$/);
    await expect(card).toHaveCSS("background-color", resting.backgroundColor);
    await expect(card).toHaveCSS("border-top-color", resting.borderTopColor);
    await expect(card).not.toHaveCSS("box-shadow", resting.boxShadow);

    await page.mouse.move(0, 0);
    await expect(card).toHaveCSS("transform", "none");
    await expect(card).toHaveCSS("background-color", resting.backgroundColor);
    await expect(card).toHaveCSS("border-top-color", resting.borderTopColor);
    await expect(card).toHaveCSS("box-shadow", resting.boxShadow);

    await page.locator("#project-catalog-search").focus();
    await page.keyboard.press("Tab");
    await link.focus();
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveCSS("outline-width", "2px");
    await expect(card).toHaveCSS("transform", resting.transform);
    await expect(card).toHaveCSS("background-color", resting.backgroundColor);
    await expect(card).toHaveCSS("border-top-color", resting.borderTopColor);
    await expect(card).toHaveCSS("box-shadow", resting.boxShadow);
    await link.blur();
    await expect(card).toHaveCSS("transform", "none");
  });
}

test("catalog search, filter, pagination and history share URL state", async ({
  page,
}) => {
  await page.goto("/projects/");
  const controls = page.locator("[data-catalog-controls]");
  const search = controls.locator('input[type="search"]');
  await search.fill("zzzz-no-match");
  await expect(page.locator("[data-catalog-search-empty]")).toBeVisible();
  await search.fill("");
  await controls.locator('select[name="category"]').selectOption("sample");
  await expect(page).toHaveURL(/category=sample/);
  await page.goBack();
  await expect(page).not.toHaveURL(/category=sample/);
  await page.goForward();
  await expect(page).toHaveURL(/category=sample/);
  await page.goto("/projects/page/2/");
  await expect(
    page.locator("[data-catalog-item]:visible [data-project-link]").first(),
  ).toHaveAttribute("href", "/projects/synthetic-project-2/");
});

test("search and category filters show matching fixture projects", async ({
  page,
}) => {
  await page.goto("/projects/");

  const controls = page.locator("[data-catalog-controls]");
  const search = controls.locator('input[type="search"]');
  const category = controls.locator('select[name="category"]');
  const visibleLinks = page.locator(
    "[data-catalog-item]:visible [data-project-link]",
  );
  const count = page.locator("[data-catalog-count-value]");

  await expect(controls).toBeVisible();
  await search.fill("Synthetic project 2");
  await expect(visibleLinks).toHaveCount(1);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(count).toHaveText("1");
  await expect
    .poll(() => new URL(page.url()).searchParams.get("q"))
    .toBe("Synthetic project 2");

  await search.fill("zzzz-no-match");
  await expect(page.locator("[data-catalog-search-empty]")).toBeVisible();
  await expect(visibleLinks).toHaveCount(0);
  await expect(
    page.getByRole("navigation", { name: "Навигация по проектам" }),
  ).toHaveCount(0);

  await search.fill("");
  await category.selectOption("other");
  await expect(visibleLinks).toHaveCount(1);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-3/",
  );
  await expect(count).toHaveText("1");
  await expect
    .poll(() => new URL(page.url()).searchParams.get("category"))
    .toBe("other");

  await category.selectOption("sample");
  await expect(count).toHaveText("2");
  await expect(
    page.locator('[data-catalog-item][data-category="sample"]'),
  ).toHaveCount(2);
  await expect(page.locator("[data-catalog-item]:visible")).toHaveCount(1);
  await expect
    .poll(() => new URL(page.url()).searchParams.get("category"))
    .toBe("sample");

  await search.fill("Synthetic project 2");
  await expect(visibleLinks).toHaveCount(1);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(count).toHaveText("1");
  await expect
    .poll(() => {
      const params = new URL(page.url()).searchParams;
      return [params.get("q"), params.get("category")];
    })
    .toEqual(["Synthetic project 2", "sample"]);

  await search.fill("zzzz-no-match");
  await expect(page.locator("[data-catalog-search-empty]")).toBeVisible();
  await page.locator("[data-catalog-reset]").click();
  await expect(search).toHaveValue("");
  await expect(category).toHaveValue("");
  await expect(count).toHaveText("3");
  await expect(page.locator("[data-catalog-item]:visible")).toHaveCount(1);
  await expect.poll(() => new URL(page.url()).pathname).toBe("/projects/");
  await expect.poll(() => new URL(page.url()).search).toBe("");
});

test("catalog cards keep one height after filtering", async ({ page }) => {
  for (const url of [
    "/projects/?category=sample#catalog-results",
    "/projects/#catalog-results",
  ]) {
    await page.goto(url);
    const cards = page.locator("[data-catalog-item]:visible .catalog-card");
    await expect(cards.first()).toBeVisible();

    const dimensions = await cards.evaluateAll((elements) =>
      elements.map((element) => ({
        card: Math.round(element.getBoundingClientRect().height),
        item: Math.round(
          element.parentElement?.getBoundingClientRect().height ?? 0,
        ),
      })),
    );
    expect(dimensions.every(({ card, item }) => card === item)).toBe(true);
  }
});

test("direct URLs, reload and history restore catalog results", async ({
  page,
}) => {
  const url = "/projects/?q=Synthetic%20project%202&category=sample";
  await page.goto(url);

  const search = page.locator('[data-catalog-controls] input[type="search"]');
  const category = page.locator(
    '[data-catalog-controls] select[name="category"]',
  );
  const count = page.locator("[data-catalog-count-value]");
  const visibleLinks = page.locator(
    "[data-catalog-item]:visible [data-project-link]",
  );
  const empty = page.locator("[data-catalog-search-empty]");

  await expect(search).toHaveValue("Synthetic project 2");
  await expect(category).toHaveValue("sample");
  await expect(visibleLinks).toHaveCount(1);
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(count).toHaveText("1");

  await page.reload();
  await expect(search).toHaveValue("Synthetic project 2");
  await expect(category).toHaveValue("sample");
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(count).toHaveText("1");

  await category.selectOption("other");
  await expect(category).toHaveValue("other");
  await expect(empty).toBeVisible();
  await expect(visibleLinks).toHaveCount(0);
  await expect(count).toHaveText("0");
  await expect
    .poll(() => {
      const params = new URL(page.url()).searchParams;
      return [params.get("q"), params.get("category")];
    })
    .toEqual(["Synthetic project 2", "other"]);

  await page.goBack();
  await expect(search).toHaveValue("Synthetic project 2");
  await expect(category).toHaveValue("sample");
  await expect(empty).toBeHidden();
  await expect(visibleLinks).toHaveAttribute(
    "href",
    "/projects/synthetic-project-2/",
  );
  await expect(count).toHaveText("1");

  await page.goForward();
  await expect(search).toHaveValue("Synthetic project 2");
  await expect(category).toHaveValue("other");
  await expect(empty).toBeVisible();
  await expect(visibleLinks).toHaveCount(0);
  await expect(count).toHaveText("0");
});

test("unknown categories select all categories on entry and history", async ({
  page,
}) => {
  await page.goto("/projects/?category=unknown");
  const category = page.locator('select[name="category"]');
  await expect(category).toHaveValue("");
  await expect(page.locator("[data-catalog-count]")).toHaveAttribute(
    "aria-live",
    "polite",
  );
  await category.selectOption("sample");
  await page.goBack();
  await expect(category).toHaveValue("");
});

test("query results stay hidden until the catalog script applies filters", async ({
  page,
}) => {
  let releaseScripts: () => void = () => {};
  const scriptsReady = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });
  await page.route("**/_astro/*.js", async (route) => {
    await scriptsReady;
    await route.continue();
  });
  await page.goto("/projects/?q=Synthetic%20project%202", {
    waitUntil: "commit",
  });
  const results = page.locator("[data-catalog-results]");
  await expect(results).toBeAttached();
  await expect(results).toHaveCSS("visibility", "hidden");
  releaseScripts();
  await expect(results).toHaveCSS("visibility", "visible");
  await expect(
    results.locator("[data-catalog-item]:visible [data-project-link]"),
  ).toHaveAttribute("href", "/projects/synthetic-project-2/");
});

test("project article return restores filters and the catalog anchor", async ({
  page,
}) => {
  await page.goto("/projects/?q=Synthetic%20project%202&category=sample");
  await page.locator("[data-catalog-item]:visible [data-project-link]").click();
  await expect(page).toHaveURL(/\/projects\/synthetic-project-2\//);

  const breadcrumbs = page.getByRole("navigation", {
    name: "Хлебные крошки",
  });
  await breadcrumbs.locator("[data-project-catalog-return]").click();
  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [
        url.pathname,
        url.searchParams.get("q"),
        url.searchParams.get("category"),
        url.hash,
      ];
    })
    .toEqual([
      "/projects/",
      "Synthetic project 2",
      "sample",
      "#catalog-results",
    ]);
  await expect(
    page.locator('[data-catalog-controls] input[name="q"]'),
  ).toHaveValue("Synthetic project 2");
  await expect(
    page.locator("[data-catalog-item]:visible [data-project-link]"),
  ).toHaveAttribute("href", "/projects/synthetic-project-2/");
  await expect(page.locator("#catalog-results")).not.toBeFocused();

  await page.goto("/projects/?q=Synthetic%20project%202&category=sample");
  await page.locator("[data-catalog-item]:visible [data-project-link]").click();
  const keyboardBreadcrumb = page
    .getByRole("navigation", {
      name: "Хлебные крошки",
    })
    .locator("[data-project-catalog-return]");
  await keyboardBreadcrumb.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#catalog-results")).toBeFocused();
  await expect(page.locator("#catalog-results")).toHaveCSS(
    "outline-style",
    "solid",
  );
});
