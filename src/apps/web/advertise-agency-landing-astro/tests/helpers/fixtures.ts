// Shared builders for stable, schema-shaped test data.
import projectFixture from "../fixtures/content/contracts/project.json";
import blocks from "../fixtures/content/articles/blocks/renderingBlocks.json";
import type { ContentBlock } from "../../src/types/contentBlocks";
import type { Project } from "../../src/types/catalog/project";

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
export function buildProject(overrides: Partial<Project> = {}): Project {
  const source = projectFixture as unknown as Project;
  return buildFixture(source, {
    content: cloneFixture(source.content),
    ...overrides,
  });
}

/** Build a plain JSON value when a test needs an isolated arbitrary fixture. */
export function jsonFixture<T extends JsonValue>(value: T): T {
  return cloneFixture(value);
}
