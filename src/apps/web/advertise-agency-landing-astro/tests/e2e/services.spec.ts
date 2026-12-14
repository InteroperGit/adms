// Browser contracts for the visible service collection and its grid.
import { expect, test } from "./fixtures";

test("services retain named actions and adapt their card grid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const section = page.locator("#services");
  const grid = section.locator(".catalog-grid");
  const cards = grid.locator(".catalog-item article");
  await expect(section.locator("h2#services-heading")).toBeVisible();
  await expect(cards).toHaveCount(5);
  await expect(cards.first()).toContainText("TEST_CARD_TITLE_1");
  await expect(cards.first()).toContainText("TEST_CARD_DESCRIPTION_1");
  await expect(cards.first().getByRole("link")).toHaveAttribute(
    "href",
    "/services/montazh/",
  );
  await expect(cards.first().getByRole("link")).toHaveAccessibleName(
    "TEST_CARDACTIONLABEL",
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
  await expect(main).toContainText("TEST_CATALOG_SUBTITLE");
  await expect(main).toContainText("TEST_CATALOG_INTRODUCTION");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("TEST_PAGE_SVETOVYE");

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
  await expect(link).toHaveAccessibleName("TEST_CATALOG_ACTION");
  await link.click();
  await expect(page).toHaveURL(/\/services\/svetovye-bukvy\/$/);
  await expect(
    page.getByRole("link", { name: "Обсудить проект" }),
  ).toBeVisible();
});

test("eight catalog cards fit each responsive layout in reading order", async ({
  page,
}) => {
  await page.goto("/__e2e/services-catalog/");
  const cards = page.locator(".catalog-item");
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
