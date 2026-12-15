import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { contentPaths } from "@/content/loaders/contentPaths.mjs";
import { serviceArticleSchema } from "@/validation/articles/serviceArticles";
import { parseContent } from "@/validation/core/parseContent";

/** Read a validated service slug from the configured article directory. */
export async function loadServiceArticleJson(entry: string) {
  const filePath = join(contentPaths.serviceArticles, `${entry}.json`);
  let source: string;
  try {
    source = await readFile(filePath, "utf8");
  } catch (cause) {
    const missing =
      cause instanceof Error && "code" in cause && cause.code === "ENOENT";
    const message = missing
      ? "Missing service article"
      : "Unreadable service article";
    throw new Error(`${message}: ${entry} (${filePath})`, { cause });
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch (cause) {
    throw new Error(`Invalid service article JSON: ${entry} (${filePath})`, {
      cause,
    });
  }
  return parseContent(serviceArticleSchema, parsed, filePath);
}
