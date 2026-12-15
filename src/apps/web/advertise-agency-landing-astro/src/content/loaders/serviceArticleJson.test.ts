// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import fixture from "@site-data/site/articles/services/vyveski.json";

let temporaryRoot: string | undefined;

afterEach(async () => {
  if (temporaryRoot) {
    await rm(temporaryRoot, { recursive: true, force: true });
    temporaryRoot = undefined;
  }
  vi.resetModules();
});

it("reads and validates the fixture from the configured service directory", async () => {
  const { loadServiceArticleJson } = await import("./serviceArticleJson");
  await expect(loadServiceArticleJson("vyveski")).resolves.toEqual(fixture);
});

it("reports syntax, metadata and block errors with the source file", async () => {
  temporaryRoot = await mkdtemp(join(tmpdir(), "service-article-"));
  const directory = join(temporaryRoot, "services");
  await mkdir(directory);
  vi.stubEnv("ARTICLE_CONTENT_ROOT", temporaryRoot);
  vi.resetModules();
  const { loadServiceArticleJson } = await import("./serviceArticleJson");
  const file = join(directory, "sample.json");
  await writeFile(file, "{");
  await expect(loadServiceArticleJson("sample")).rejects.toThrow(
    "Invalid service article JSON: sample",
  );
  for (const [value, field] of [
    [{ ...fixture, approved: "yes" }, "approved"],
    [{ ...fixture, content: [] }, "content"],
  ] as const) {
    await writeFile(file, JSON.stringify(value));
    await expect(loadServiceArticleJson("sample")).rejects.toThrow(
      `Invalid content in ${file}:\n${field}:`,
    );
  }
});
