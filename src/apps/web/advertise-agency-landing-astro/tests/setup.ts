import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { resolve } from "node:path";
import { resetBrowserState } from "./helpers/browser";

// Tests default to production; mode-specific scenarios override this explicitly.
process.env.SITE_MODE = "production";
process.env.ARTICLE_CONTENT_ROOT = resolve(
  "tests/fixtures/content/site/articles",
);

// Astro's Vitest config does not sync collections. Compile synthetic entries
// independently of the local Astro cache.
vi.mock("astro:content", () => {
  return {
    async getCollection(name: string) {
      if (name !== "serviceArticles") {
        return [];
      }
      const modules = import.meta.glob<{
        frontmatter: Record<string, unknown>;
        file: string;
      }>("./fixtures/content/site/articles/services/*.mdx");
      return Promise.all(
        Object.entries(modules).map(async ([path, load]) => {
          const { frontmatter, file } = await load();
          const { content, ...data } = frontmatter;
          const id = path
            .split("/")
            .at(-1)!
            .replace(/\.mdx$/, "");
          return { id, data, filePath: file, content, collection: name };
        }),
      );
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
