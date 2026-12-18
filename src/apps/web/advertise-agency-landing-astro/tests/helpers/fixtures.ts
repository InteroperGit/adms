// Shared builders for stable, schema-shaped test data.
import projectFixture from "@site-data/contracts/project.json";
import blocks from "@site-data/articles/blocks/renderingBlocks.json";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import type { Project } from "@/types/catalog/projects";

type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

/** Clone JSON fixtures so a test can mutate its copy safely. */
export function cloneFixture<T>(value: T): T {
  return structuredClone(value);
}

/** Apply shallow overrides to a cloned fixture without sharing nested data. */
export function buildFixture<T extends object>(
  value: T,
  overrides: Partial<T> = {},
): T {
  return { ...cloneFixture(value), ...cloneFixture(overrides) };
}

/** Return content blocks that can be passed directly to block components. */
export function buildContentBlocks(
  overrides: Partial<ContentBlock>[] = [],
): ContentBlock[] {
  const source = cloneFixture(blocks) as ContentBlock[];
  return source.map((block, index) => ({
    ...block,
    ...overrides[index],
  })) as ContentBlock[];
}

/** Build a minimal project article for catalog and article tests. */
export function buildProject(
  overrides: Omit<Partial<Project>, "article"> & {
    article?: Partial<Project["article"]>;
  } = {},
): Project {
  const source = cloneFixture(projectFixture) as Project;
  const { article, ...metadata } = overrides;
  const project = { ...source, ...cloneFixture(metadata) };
  return {
    ...project,
    article: {
      ...source.article,
      title: project.title,
      description: project.description,
      status: project.status,
      ...cloneFixture(article),
    },
  };
}

/** Build a plain JSON value when a test needs an isolated arbitrary fixture. */
export function jsonFixture<T extends JsonValue>(value: T): T {
  return cloneFixture(value);
}
