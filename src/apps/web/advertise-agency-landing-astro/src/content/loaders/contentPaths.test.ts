// Content path tests keep runtime, CI, E2E, and fixture roots independent.
import { expect, it } from "vitest";
import {
  getContentPaths,
  resolveContentPath,
} from "@/content/loaders/contentPaths.mjs";

it("derives site and article paths from one content root", () => {
  const paths = getContentPaths({}, { contentRoot: "temporary/content" });

  expect(paths.site).toMatch(/temporary[\\/]content[\\/]data[\\/]site$/);
  expect(paths.articles).toMatch(
    /temporary[\\/]content[\\/]data[\\/]articles$/,
  );
  expect(paths.serviceArticles).toMatch(/articles[\\/]services$/);
  expect(paths.projectArticles).toMatch(/articles[\\/]projects$/);
  expect(paths.siteMedia).toMatch(/content[\\/]media[\\/]site$/);
  expect(paths.articleMedia).toMatch(/content[\\/]media[\\/]articles$/);
});

it("allows site and article roots to move independently", () => {
  const paths = getContentPaths(
    {},
    {
      contentRoot: "temporary/content",
      siteRoot: "temporary/site-data",
      articlesRoot: "temporary/article-data",
    },
  );

  expect(paths.site).toMatch(/temporary[\\/]site-data$/);
  expect(paths.articles).toMatch(/temporary[\\/]article-data$/);
});

it("maps manifest paths to their configured roots", () => {
  const paths = getContentPaths(
    {},
    {
      siteRoot: "temporary/site-data",
      articlesRoot: "temporary/article-data",
    },
  );

  expect(resolveContentPath("site/settings/site.json", paths)).toMatch(
    /site-data[\\/]settings[\\/]site\.json$/,
  );
  expect(
    resolveContentPath("articles/projects/starter-project.mdx", paths),
  ).toMatch(/article-data[\\/]projects[\\/]starter-project\.mdx$/);
});
