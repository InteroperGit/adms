// Load production TypeScript contracts for Node-based content regression tests.
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import ts from "typescript";
import { contentPaths } from "../../src/content/loaders/contentPaths.mjs";

const modules = new Map();
export async function moduleURL(path, dataRoot = contentPaths.root) {
  const absolute = resolve(path);
  const cacheKey = `${absolute}:${resolve(dataRoot)}`;
  if (modules.has(cacheKey)) {
    return modules.get(cacheKey);
  }
  const source = await readFile(absolute, "utf8");
  if (absolute.endsWith(".json")) {
    const code = `export default ${JSON.stringify(JSON.parse(source))};`;
    const url = `data:text/javascript;base64,${Buffer.from(code).toString(
      "base64",
    )}`;
    modules.set(cacheKey, url);
    return url;
  }
  let code = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
  }).outputText;
  const imports = [...code.matchAll(/from ['"]([^'"]+)['"]/g)];
  for (const match of imports) {
    const specifier = match[1];
    // Match the application aliases; JSON modules expose the actual fixture.
    let localPath;
    if (specifier.startsWith("@site-data/site/")) {
      localPath = resolve(
        dataRoot,
        "site",
        specifier.slice("@site-data/site/".length),
      );
    } else if (specifier.startsWith("@site-data/")) {
      localPath = resolve(dataRoot, specifier.slice("@site-data/".length));
    } else if (specifier.startsWith("@/")) {
      localPath = resolve("src", specifier.slice(2));
    } else if (specifier.startsWith(".")) {
      localPath = resolve(dirname(absolute), specifier);
    }
    const url = localPath
      ? await moduleURL(
          localPath.endsWith(".json") ? localPath : `${localPath}.ts`,
          dataRoot,
        )
      : import.meta.resolve(specifier);
    code = code.replace(match[0], `from ${JSON.stringify(url)}`);
  }
  const url = `data:text/javascript;base64,${Buffer.from(code).toString(
    "base64",
  )}`;
  modules.set(cacheKey, url);
  return url;
}
