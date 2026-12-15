// @vitest-environment node
import { expect, it } from "vitest";
import { getBreadcrumb, siteSettings } from "./site";

it("looks up arbitrary breadcrumbs and reports missing keys", () => {
  const custom = { label: "Custom page", href: "/custom/" };
  siteSettings.breadcrumbs.customPage = custom;
  try {
    expect(getBreadcrumb("customPage")).toEqual(custom);
    expect(() => getBreadcrumb("missingPage")).toThrow(
      'Missing breadcrumb "missingPage" in ' +
        "data/content/data/site/settings/site.json",
    );
    expect(() => getBreadcrumb("toString")).toThrow("Missing breadcrumb");
  } finally {
    delete siteSettings.breadcrumbs.customPage;
  }
});
