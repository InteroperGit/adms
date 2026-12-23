import { expect, test } from "@tests/e2e/fixtures";
import { expectNoTypographyUtilityConflicts } from "@tests/e2e/support/themeTypography";

const roles = [
  "page-title",
  "section-title",
  "tile-title",
  "subtitle",
  "subtitle-large",
  "menu",
  "intro",
  "body",
  "card-text",
  "emphasis",
  "button",
  "link",
  "label",
  "tag",
  "note",
  "note-medium",
  "outline-number",
];

test("Classic exposes shared roles with its own styles", async ({ page }) => {
  await page.goto("/__e2e/themes/classic/typography/");
  await expectNoTypographyUtilityConflicts(page, [...roles, "multiline"]);
  for (const role of roles) {
    const element = page.locator(`[data-role="${role}"]`);
    await expect(element).toHaveClass(new RegExp(`text-${role}`));
    await expect(element).toHaveCSS("font-family", /Segoe UI/);
  }
  const weights: Record<string, string> = {
    "page-title": "700",
    "section-title": "700",
    "tile-title": "700",
    emphasis: "700",
    button: "600",
    link: "700",
    label: "700",
    "note-medium": "500",
  };
  for (const width of [390, 900, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const role of roles) {
      const element = page.locator(`[data-role="${role}"]`);
      await expect(element).toHaveCSS("font-weight", weights[role] ?? "400");
      const size = await element.evaluate((el) =>
        parseFloat(getComputedStyle(el).fontSize),
      );
      const expected =
        role === "page-title"
          ? Math.max(28, Math.min(width * 0.028, 40)) * 0.84
          : role === "section-title" || role === "tile-title"
            ? Math.max(28, Math.min(width * 0.028, 40))
            : role === "subtitle" || role === "subtitle-large"
              ? 18
              : role === "button"
                ? 14
                : 16;
      expect(size).toBeCloseTo(expected, 1);
    }
  }
  await expect(page.locator('[data-role="section-title"]')).toHaveCSS(
    "text-transform",
    "none",
  );
  await expect(page.locator('[data-role="page-title"]')).toHaveCSS(
    "text-transform",
    "none",
  );
  await expect(page.locator('[data-role="button"]')).toHaveCSS(
    "font-size",
    "14px",
  );
  const body = page.locator('[data-role="body"]');
  await body.evaluate((element) => {
    const parent = element.parentElement;
    if (parent) {
      parent.style.fontWeight = "500";
      parent.style.lineHeight = "2";
    }
  });
  await expect(body).toHaveCSS("font-weight", "500");
  await expect(body).toHaveCSS("line-height", "32px");
});
