import { expect, type Page } from "@playwright/test";

// Catch a Tailwind utility that would override a shared typography role.
export async function expectNoTypographyUtilityConflicts(
  page: Page,
  roles: string[],
): Promise<void> {
  const conflicts = await page.evaluate((names) => {
    const found: string[] = [];
    const visit = (rules: CSSRuleList, inUtilities: boolean) => {
      for (const rule of rules) {
        const layer = rule as CSSGroupingRule & { name?: string };
        const utilityLayer = inUtilities || layer.name === "utilities";
        if (utilityLayer && rule instanceof CSSStyleRule) {
          for (const name of names) {
            const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const selector = new RegExp(`\\.text-${escaped}(?![\\w-])`);
            if (selector.test(rule.selectorText)) {
              found.push(name);
            }
          }
        }
        if ("cssRules" in rule) {
          visit(layer.cssRules, utilityLayer);
        }
      }
    };
    for (const sheet of document.styleSheets) {
      visit(sheet.cssRules, false);
    }
    return found;
  }, roles);
  expect(conflicts).toEqual([]);
}
