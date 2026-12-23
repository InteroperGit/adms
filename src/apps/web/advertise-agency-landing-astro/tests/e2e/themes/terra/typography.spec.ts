import { expect, test } from "@tests/e2e/fixtures";
import { expectNoTypographyUtilityConflicts } from "@tests/e2e/support/themeTypography";
import { palettes } from "./palette";

const sizes = {
  h3: [24, 28],
  h4: [20, 22],
  h5: [17, 18],
  h6: [15, 16],
  "[data-role=section-title]": [52, 84],
  "[data-role=tile-title]": [34, 48],
  "[data-role=subtitle]": [18, 22],
  "[data-role=subtitle-large]": [18, 32],
  "[data-role=menu]": [22, 19],
  "[data-role=intro]": [17, 19],
  "[data-role=body]": [16, 17],
  "[data-role=card-text]": [15, 16],
  "[data-role=button]": [16, 17],
  "[data-role=label]": [15, 15],
  "[data-role=tag]": [13, 13],
  "[data-role=note]": [13, 14],
  "[data-role=note-medium]": [13, 14],
  "[data-role=outline-number]": [72, 88],
};

const roleStyles = {
  "page-title": ["Oswald", "700", "uppercase", 0.95],
  "section-title": ["Oswald", "700", "uppercase", 0.95],
  "tile-title": ["Oswald", "700", "uppercase", 1.02],
  subtitle: ["Oswald", "600", "uppercase", 1.2],
  "subtitle-large": ["Oswald", "600", "uppercase", 1.2],
  menu: ["Oswald", "600", "uppercase", 1.65],
  intro: ["Manrope", "400", "none", 1.5],
  body: ["Manrope", "400", "none", 1.65],
  "card-text": ["Manrope", "400", "none", 1.5],
  emphasis: ["Manrope", "800", "none", 1.65],
  button: ["Manrope", "800", "none", 1],
  link: ["Manrope", "700", "none", 1.65],
  label: ["Manrope", "800", "none", 1.3],
  tag: ["Manrope", "800", "uppercase", 1.65],
  note: ["Manrope", "400", "none", 1.4],
  "note-medium": ["Manrope", "500", "none", 1.4],
  "outline-number": ["Oswald", "700", "uppercase", 1.65],
} as const;

for (const width of [390, 900, 1440]) {
  for (const theme of ["light", "dark"] as const) {
    test(`Terra scale at ${width}px in ${theme}`, async ({
      page,
      browserName,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/__e2e/themes/terra/typography/");
      await page.locator("html").evaluate((el, value) => {
        el.setAttribute("data-theme", value);
      }, theme);
      await page.evaluate(() => document.fonts.ready);
      await expectNoTypographyUtilityConflicts(page, [
        ...Object.keys(roleStyles),
        "multiline",
      ]);
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        palettes[theme].surface,
      );
      for (const [level, size] of [
        [1, Math.min(80, Math.max(40, width * 0.055))],
        [2, Math.min(60, Math.max(40, width * 0.042))],
      ]) {
        const actualSize = await page
          .locator(`h${level}`)
          .first()
          .evaluate((element) =>
            parseFloat(getComputedStyle(element).fontSize),
          );
        expect(Math.abs(actualSize - size)).toBeLessThan(0.1);
      }
      for (const [selector, values] of Object.entries(sizes)) {
        await expect(page.locator(selector).first()).toHaveCSS(
          "font-size",
          `${values[width < 835 ? 0 : 1]}px`,
        );
      }
      const pageTitleSize = await page
        .locator('[data-role="page-title"]')
        .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      expect(pageTitleSize).toBeCloseTo(width < 835 ? 43.68 : 70.56, 1);
      for (const [role, [family, weight, transform, leading]] of Object.entries(
        roleStyles,
      )) {
        const element = page.locator(`[data-role="${role}"]`);
        await expect(element).toHaveCSS("font-family", new RegExp(family));
        await expect(element).toHaveCSS("font-weight", weight);
        await expect(element).toHaveCSS("text-transform", transform);
        const [size, lineHeight] = await element.evaluate((el) => {
          const style = getComputedStyle(el);
          return [parseFloat(style.fontSize), parseFloat(style.lineHeight)];
        });
        expect(lineHeight).toBeCloseTo(size * leading, 1);
      }
      await expect(page.locator('[data-role="link"]')).toHaveCSS(
        "text-decoration-line",
        "underline",
      );
      await expect(page.locator('[data-role="outline-number"]')).toHaveCSS(
        "-webkit-text-stroke-width",
        "2px",
      );
      for (const level of [1, 2, 3, 4, 5, 6]) {
        const heading = page.locator(`h${level}`).first();
        await expect(heading).toHaveCSS(
          "font-family",
          level <= 4 ? /Oswald/ : /Manrope/,
        );
        await expect(heading).toHaveCSS(
          "text-transform",
          level <= 4 ? "uppercase" : "none",
        );
      }
      for (const role of ["subtitle", "subtitle-large", "menu", "tag"]) {
        const factor = role === "menu" ? 0.06 : role === "tag" ? 0.05 : 0.02;
        const [size, spacing] = await page
          .locator(`[data-role="${role}"]`)
          .evaluate((el) => {
            const style = getComputedStyle(el);
            return [
              parseFloat(style.fontSize),
              parseFloat(style.letterSpacing),
            ];
          });
        expect(spacing).toBeCloseTo(size * factor, 1);
      }
      for (const [selector, weight, leading] of [
        ["h1", "700", 1],
        ["h2", "700", 0.95],
        ["h3", "700", 1.1],
        ["h4", "600", 1.2],
        ["h5", "800", 1.3],
        ["h6", "800", 1.3],
        ["[data-role=intro]", "400", 1.5],
        ["[data-role=body]", "400", 1.65],
        ["[data-role=card-text]", "400", 1.5],
      ] as const) {
        const element = page.locator(selector).first();
        await expect(element).toHaveCSS("font-weight", weight);
        const values = await element.evaluate((el) => {
          const style = getComputedStyle(el);
          return [parseFloat(style.fontSize), parseFloat(style.lineHeight)];
        });
        expect(values[1]).toBeCloseTo(values[0] * leading, 1);
      }
      expect(
        await page.evaluate(() =>
          document.fonts.check(
            "700 16px Oswald",
            "Кириллица Latin 123 ₽ № « » — …",
          ),
        ),
      ).toBe(true);
      expect(
        await page.evaluate(() =>
          document.fonts.check(
            "800 16px Manrope",
            "Кириллица Latin 123 ₽ № « » — …",
          ),
        ),
      ).toBe(true);
      await expect(page.locator("h2.text-multiline")).toHaveCSS(
        "line-height",
        `${width < 835 ? 52 : 84}px`,
      );
      await page.screenshot({
        path: `output/playwright/terra-350/${browserName}-${theme}-${width}.png`,
        fullPage: true,
      });
    });
  }
}

test("fallback stacks remain usable when font files fail", async ({ page }) => {
  await page.route("**/*.woff2", (route) => route.abort());
  await page.goto("/__e2e/themes/terra/typography/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("h1")).toHaveCSS(
    "font-family",
    /Oswald, "?Arial Narrow"?, sans-serif/,
  );
  await expect(page.locator("[data-role=body]")).toHaveCSS(
    "font-family",
    /Manrope, "?Segoe UI"?, Arial, sans-serif/,
  );
  await expect(page.locator("h1")).toBeVisible();
});

test("local fonts render required glyphs", async ({ page, browserName }) => {
  if (browserName !== "chromium") {
    return;
  }
  await page.goto("/__e2e/themes/terra/typography/");
  await page.evaluate(() => {
    for (const family of ["Oswald", "Manrope"]) {
      for (const [index, char] of [..."КириллицаLatin123₽№«»—…"].entries()) {
        const sample = document.createElement("span");
        sample.id = `glyph-${family}-${index}`;
        sample.style.fontFamily = family;
        sample.style.fontWeight = "700";
        sample.textContent = char;
        document.body.append(sample);
      }
    }
  });
  await page.evaluate(() => document.fonts.ready);
  const session = await page.context().newCDPSession(page);
  await session.send("DOM.enable");
  await session.send("CSS.enable");
  const { root } = await session.send("DOM.getDocument");
  for (const family of ["Oswald", "Manrope"]) {
    for (const index of [..."КириллицаLatin123₽№«»—…"].keys()) {
      const { nodeId } = await session.send("DOM.querySelector", {
        nodeId: root.nodeId,
        selector: `#glyph-${family}-${index}`,
      });
      const { fonts } = await session.send("CSS.getPlatformFontsForNode", {
        nodeId,
      });
      expect(
        fonts.some(
          (font) =>
            font.isCustomFont &&
            font.familyName.includes(family) &&
            font.glyphCount > 0,
        ),
      ).toBe(true);
    }
  }
  await session.detach();
});
