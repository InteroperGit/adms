// Browser contracts for the visible service collection and its grid.
import { expect, test } from "./fixtures";

test("introduction cards keep their composition and readable content", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("#introduction .catalog-item");
  // Production fixtures publish one card; clone it to exercise a full grid.
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("link")).toHaveAccessibleName(
    "TEST_INTRO_ARIA_svetovye-bukvy",
  );
  await cards.first().evaluate((first) => {
    for (let index = 0; index < 2; index++) {
      const card = first.cloneNode(true) as HTMLElement;
      card.style.setProperty("--catalog-height", "1");
      first.parentElement!.append(card);
    }
  });
  await expect(cards).toHaveCount(3);

  for (const width of [390, 900, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((node) => {
        const card = node.getBoundingClientRect();
        const content = node.querySelector(".content")!.getBoundingClientRect();
        return {
          x: card.x,
          y: card.y,
          bottom: card.bottom,
          contentBottom: content.bottom,
        };
      }),
    );
    for (const box of boxes) {
      expect(box.contentBottom).toBeLessThanOrEqual(box.bottom + 1);
    }
    if (width >= 1024) {
      expect(boxes[1].x).toBeGreaterThan(boxes[0].x);
      expect(boxes[1].y).toBeCloseTo(boxes[0].y, 0);
      expect(boxes[2].x).toBeCloseTo(boxes[1].x, 0);
      expect(boxes[2].y).toBeGreaterThan(boxes[1].y);
      expect(boxes[2].bottom).toBeCloseTo(boxes[0].bottom, 0);
    } else {
      expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[0].bottom);
      expect(boxes[2].y).toBeGreaterThanOrEqual(boxes[1].bottom);
    }
  }
});

test("hovered service cards remain visible above the grid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const grid = page.locator("#services .catalog-grid");
  const card = grid.locator("article").first();
  await card.hover();
  await expect
    .poll(() =>
      card.evaluate((element) => {
        const grid = element.closest(".catalog-grid")!;
        const bounds = element.getBoundingClientRect();
        const top = grid.getBoundingClientRect().top;
        const target = document.elementFromPoint(
          bounds.left + bounds.width / 2,
          bounds.top + 1,
        );
        return bounds.top < top && element.contains(target);
      }),
    )
    .toBe(true);
});

test("services retain named actions and adapt their card grid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const section = page.locator("#services");
  const grid = section.locator(".catalog-grid");
  const cards = grid.locator(".catalog-item article");
  await expect(section.locator("h2#services-heading")).toBeVisible();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("TEST_NAME_SVETOVYE_BUKVY");
  await expect(cards.first()).toContainText("TEST_DESCRIPTION_SVETOVYE_BUKVY");
  await expect(cards.first().getByRole("link")).toHaveAttribute(
    "href",
    "/services/svetovye-bukvy/",
  );
  await expect(cards.first().getByRole("link")).toHaveAccessibleName(
    "TEST_SECTION_ARIA_svetovye-bukvy",
  );
  expect(
    await grid.evaluate(
      (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
    ),
  ).toBe(1);

  await page.setViewportSize({ width: 1280, height: 900 });
  expect(
    await grid.evaluate(
      (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
    ),
  ).toBe(4);
});

test("catalog adapts and links to an existing service article", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator("#services")
    .getByRole("link", {
      name: "TEST_ACTIONLABEL",
    })
    .click();
  await expect(page).toHaveURL(/\/services\/$/);
  const main = page.locator("main");
  const cards = main.locator(".catalog-item");
  await expect(main.locator("h1")).toHaveCount(1);
  await expect(main.locator("h1")).toHaveClass(/\btext-page-title\b/);
  await expect(main).toContainText("TEST_CATALOG_SUBTITLE");
  await expect(main).toContainText("TEST_CATALOG_INTRODUCTION");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("TEST_NAME_SVETOVYE_BUKVY");

  for (const width of [390, 900, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((node) => {
        const box = node.getBoundingClientRect();
        return { x: box.x, y: box.y, width: box.width };
      }),
    );
    expect(boxes[0].width).toBeGreaterThan(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }

  const link = cards.first().getByRole("link");
  await expect(link).toHaveAccessibleName("TEST_PAGE_ARIA_svetovye-bukvy");
  await link.click();
  await expect(page).toHaveURL(/\/services\/svetovye-bukvy\/$/);
  await expect(page.locator("main article")).toContainText(
    "Synthetic E2E service",
  );
  await expect(
    page.locator("main article").getByRole("button", { name: "Отправить" }),
  ).toBeVisible();
});

test("page title remains readable with long text and enlarged type", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/services/");
  const title = page.locator("#services-index-heading");
  const subtitle = page.locator(".catalog-subtitle");
  await title.evaluate((element) => {
    element.textContent = "VeryLongUnbrokenPageTitleForResponsiveTesting";
  });
  await page.locator("html").evaluate((element) => {
    element.style.fontSize = "200%";
  });
  await expect(title).toBeVisible();
  const bounds = await title.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    bottom: element.getBoundingClientRect().bottom,
  }));
  const subtitleBox = await subtitle.boundingBox();
  expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.clientWidth + 1);
  expect(subtitleBox).not.toBeNull();
  expect(subtitleBox!.y).toBeGreaterThanOrEqual(bounds.bottom - 1);
});

test("eight catalog cards fit each responsive layout in reading order", async ({
  page,
}) => {
  await page.goto("/__e2e/services-catalog/");
  const cards = page.locator("#catalog-fixture .catalog-item");
  await expect(cards).toHaveCount(8);
  for (const width of [390, 900, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((node) => {
        const box = node.getBoundingClientRect();
        return { x: box.x, y: box.y, width: box.width };
      }),
    );
    expect(boxes[1].y === boxes[0].y).toBe(width >= 835);
    if (width === 900) {
      expect(boxes[7].width).toBeCloseTo(boxes[0].width * 2 + 16, 0);
    }
    const wideDescription = await cards
      .nth(7)
      .locator(".description")
      .boundingBox();
    const wideAction = await cards.nth(7).getByRole("link").boundingBox();
    expect(wideDescription).not.toBeNull();
    expect(wideAction).not.toBeNull();
    if (width === 1280) {
      expect(boxes[0].width).toBeCloseTo(boxes[1].width, 0);
      expect(boxes[2].width).toBeCloseTo(boxes[3].width, 0);
      expect(boxes[4].y).toBe(boxes[5].y);
      expect(boxes[6].y).toBeGreaterThan(boxes[5].y);
      expect(boxes[7].y).toBeGreaterThan(boxes[6].y);
      expect(boxes[7].width).toBeGreaterThan(boxes[0].width);
      expect(wideAction!.x).toBeGreaterThan(wideDescription!.x);
      expect(wideAction!.y).toBeLessThan(
        wideDescription!.y + wideDescription!.height,
      );
      const rowActions = await cards
        .locator(".action")
        .evaluateAll((nodes) =>
          nodes.slice(0, 2).map((node) => node.getBoundingClientRect().bottom),
        );
      expect(rowActions[0]).toBeCloseTo(rowActions[1], 0);
    } else {
      expect(wideAction!.y).toBeGreaterThanOrEqual(
        wideDescription!.y + wideDescription!.height,
      );
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  const links = cards.getByRole("link");
  await links.first().focus();
  for (let index = 0; index < 8; index++) {
    await expect(links.nth(index)).toBeFocused();
    if (index < 7) {
      await page.keyboard.press("Tab");
    }
  }
});
