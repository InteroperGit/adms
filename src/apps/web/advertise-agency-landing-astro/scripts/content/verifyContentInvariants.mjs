// Check JSON content invariants before the schema-backed Astro build.
// This gives content editors a fast, dependency-free diagnostic command.
import { readFile, readdir } from "node:fs/promises";
import { contentPaths } from "../../src/content/loaders/contentPaths.mjs";

const directory = contentPaths.site;
// Invalid fixtures and historical snapshots have dedicated regression tests.
// Recursively inspect all authored production JSON, including new subfolders.
async function productionFiles(path) {
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== "fixtures") {
      files.push(...(await productionFiles(`${path}/${entry.name}`)));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      files.push(`${path}/${entry.name}`);
    }
  }
  return files;
}
async function productionMdxFiles(path) {
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== "fixtures") {
      files.push(...(await productionMdxFiles(`${path}/${entry.name}`)));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      files.push(`${path}/${entry.name}`);
    }
  }
  return files;
}
const files = await productionFiles(directory);
const mdxFiles = await productionMdxFiles(contentPaths.articles);
const urlFields = new Set([
  "avatar",
  "endpoint",
  "href",
  "image",
  "mapSrc",
  "src",
]);
const errors = [];

function visit(value, path) {
  if (Array.isArray(value)) {
    const keyed = value.filter(
      (item) => item && typeof item === "object" && "id" in item,
    );
    const seen = new Map();
    keyed.forEach((item, index) => {
      const id = item.id;
      const first = seen.get(id);
      if (first !== undefined) {
        errors.push(`${path}[${index}].id duplicates ${path}[${first}].id`);
      } else {
        seen.set(id, index);
      }
    });
    value.forEach((item, index) => visit(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") {
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    const childPath = `${path}.${key}`;
    if (urlFields.has(key) && typeof child === "string" && child) {
      if (/^[a-z]+:/i.test(child) && !/^https?:\/\//i.test(child)) {
        errors.push(`${childPath} uses an unsafe URL scheme`);
      }
      // Control characters and spaces are invalid in authored URL values.
      // eslint-disable-next-line no-control-regex
      if (/[\u0000-\u0020\u007f\\]/.test(child)) {
        errors.push(`${childPath} contains control characters or spaces`);
      }
      if (child.startsWith("//")) {
        errors.push(`${childPath} must not be protocol-relative`);
      }
      try {
        const parsed = new URL(child, "https://content.invalid");
        if (parsed.username || parsed.password) {
          errors.push(`${childPath} contains URL credentials`);
        }
      } catch {
        errors.push(`${childPath} is not a valid URL or root-relative path`);
      }
    }
    if (
      (key === "width" ||
        key === "height" ||
        key === "imageWidth" ||
        key === "imageHeight") &&
      (!Number.isInteger(child) || child <= 0)
    ) {
      errors.push(`${childPath} must be a positive integer`);
    }
    visit(child, childPath);
  }
}

for (const file of files) {
  const data = JSON.parse(await readFile(file, "utf8"));
  visit(data, file);
}

// MDX blocks embed JSON props. Empty strings there pass the JSON invariant
// scan but fail the block schemas later during catalog loading. Catch them at
// the content boundary so `verify:content` reports the source and line.
for (const file of mdxFiles) {
  const source = await readFile(file, "utf8");
  source.split("\n").forEach((line, index) => {
    if (/"[^"\n]+"\s*:\s*"\s*"/.test(line)) {
      errors.push(`${file}:${index + 1} contains a blank string value`);
    }
    if (/^\s*["']\s*["'],?\s*$/.test(line)) {
      errors.push(`${file}:${index + 1} contains a blank list value`);
    }
  });
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Content invariants passed for ${files.length} files.`);
}
