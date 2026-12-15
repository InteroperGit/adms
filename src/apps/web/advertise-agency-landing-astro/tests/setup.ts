import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { resolve } from "node:path";
import { resetBrowserState } from "./helpers/browser";

// Tests default to production; mode-specific scenarios override this explicitly.
process.env.SITE_MODE = "production";
process.env.ARTICLE_CONTENT_ROOT = resolve(
  "tests/fixtures/content/site/articles",
);

// Astro's Vitest config does not sync collections. Use the synthetic service
// entry built by the real MDX compiler, independent of the local Astro cache.
vi.mock("astro:content", () => {
  const id = "obyomnye-konstruktsii";
  return {
    async getCollection(name: string) {
      if (name !== "serviceArticles") {
        return [];
      }
      // prettier-ignore
      const { frontmatter, file } = await import(
        "./fixtures/content/site/articles/services/obyomnye-konstruktsii.mdx"
      );
      const { content, ...data } = frontmatter;
      return [{ id, data, filePath: file, content, collection: name }];
    },
    async render(entry: { content: unknown }) {
      return { remarkPluginFrontmatter: { content: entry.content } };
    },
  };
});

afterEach(() => {
  resetBrowserState();
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
