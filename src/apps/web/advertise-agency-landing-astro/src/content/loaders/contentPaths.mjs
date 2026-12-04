// Resolve runtime, fixture, and article roots from one content configuration.
import { join, resolve } from "node:path";

const DEFAULT_CONTENT_ROOT = "data/content";
const DEFAULT_FIXTURE_ROOT = "tests/fixtures/content";

function configuredRoot(value, fallback) {
  return resolve(value ?? fallback);
}

export function getContentPaths(environment = process.env, options = {}) {
  const contentRoot = configuredRoot(
    options.contentRoot ??
      environment.CONTENT_ROOT ??
      environment.E2E_CONTENT_ROOT ??
      environment.CI_CONTENT_ROOT,
    DEFAULT_CONTENT_ROOT,
  );
  const fixtureRoot = configuredRoot(
    options.fixtureRoot ?? environment.CONTENT_FIXTURE_ROOT,
    DEFAULT_FIXTURE_ROOT,
  );
  const siteRoot = configuredRoot(
    options.siteRoot ?? environment.SITE_CONTENT_ROOT,
    join(contentRoot, "data", "site"),
  );
  const articlesRoot = configuredRoot(
    options.articlesRoot ?? environment.ARTICLE_CONTENT_ROOT,
    join(contentRoot, "data", "articles"),
  );
  const mediaRoot = configuredRoot(
    options.mediaRoot ?? environment.CONTENT_MEDIA_ROOT,
    join(contentRoot, "media"),
  );
  const catalogFixtureRoot = environment.E2E_CONTENT_ROOT
    ? join(contentRoot, "fixtures")
    : fixtureRoot;

  return Object.freeze({
    root: contentRoot,
    site: siteRoot,
    articles: articlesRoot,
    serviceArticles: join(articlesRoot, "services"),
    projectArticles: join(articlesRoot, "projects"),
    media: mediaRoot,
    siteMedia: join(mediaRoot, "site"),
    articleMedia: join(mediaRoot, "articles"),
    fixtureRoot,
    catalogFixtureRoot,
    articleFixtures: environment.E2E_CONTENT_ROOT
      ? join(contentRoot, "fixtures", "articles")
      : join(fixtureRoot, "articles"),
  });
}

export const contentPaths = getContentPaths();

export function resolveContentPath(relativePath, paths = contentPaths) {
  if (relativePath.startsWith("site/")) {
    return join(paths.site, relativePath.slice("site/".length));
  }
  if (relativePath.startsWith("articles/")) {
    return join(paths.articles, relativePath.slice("articles/".length));
  }
  throw new Error(`Unsupported content path: ${relativePath}`);
}
