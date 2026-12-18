const ARTICLES_PATH_PREFIX = "articles/";
const STARTER_PROJECT_PATH = "articles/projects/starter-project.mdx";
const FIXTURE_PROJECT_PATH = "articles/projects/synthetic-project-1.mdx";

export function fixtureOutputPath(entry) {
  return entry.output === STARTER_PROJECT_PATH
    ? FIXTURE_PROJECT_PATH
    : entry.output;
}

export function fixtureSourcePath(entry) {
  const isArticlePath = entry.path.startsWith(ARTICLES_PATH_PREFIX);
  if (isArticlePath) {
    return `site/${fixtureOutputPath(entry)}`;
  }
  return entry.path;
}
