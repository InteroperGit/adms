import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const source = readFileSync("src/layouts/Layout.astro", "utf8");

it("keeps the page slot outside the constrained site container", () => {
  expect(source).toContain("seoTitle?: string;");
  expect(source).toContain('<main class="flex-1">');
  expect(source).not.toContain('class="page-container"');
});
