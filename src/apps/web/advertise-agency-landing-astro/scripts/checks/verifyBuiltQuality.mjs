// Check generated HTML for stable layout, semantics, and basic accessibility.
// Browser and assistive-technology behavior still needs real-device review.
import { access, readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { hasValidLeadImage } from "./verifyLeadImageQuality.mjs";

const sitemapLocationPattern = /<loc>/;
const distPrefixPattern = /^dist[\\/]/;
const canonicalPattern = /<link rel="canonical" href="([^"]+)"/;
const idPattern = /\sid="([^"]+)"/g;
const noindexPattern = /name="robots" content="noindex, follow"/;
const draftFixturePattern = /DRAFT_(?:BLOCK|IMAGE)_MUST_NOT_RENDER/;
const indexFilePattern = /index\.html$/;
const notFoundFilePattern = /^\/404\.html$/;
const resourcePattern = /\b(href|src)="([^"<>]+)"/g;
const htmlLanguagePattern = /<html\b[^>]*\blang="[^"]+"/;
const titlePattern = /<title>[^<]+<\/title>/;
const descriptionPattern = /<meta name="description" content="[^"]+"/;
const headingPattern = /<h([1-6])\b/g;
const imagePattern = /<img\b(?:"[^"]*"|'[^']*'|[^'">])*>/g;
const altAttributePattern = /\balt(?:\s|=)/;
const brandLogoPattern = /class="[^"]*\bbrand-logo\b/;
const whitespacePattern = /\s+/;
const detailRoutePattern =
  /[/\\](?:projects[/\\]\d+|services[/\\][a-z0-9-]+)[/\\]/;
const positiveTabindexPattern = /\btabindex=["'][1-9]/;
const unsafeHrefPattern = /href=["'](?:javascript:|data:)/i;
const localOrigin = "https://local.invalid";

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      files.push(...(await htmlFiles(path)));
    } else if (entry.name.endsWith(".html")) {
      files.push(path);
    }
  }
  return files;
}

function attribute(tag, name) {
  const attributePattern = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`);
  return tag.match(attributePattern)?.slice(1).find(Boolean);
}

function checkSitemap(sitemap, origin, errors) {
  const invalidOriginPolicy = origin
    ? !sitemap.includes(new URL("/", origin).href)
    : sitemapLocationPattern.test(sitemap);
  if (invalidOriginPolicy) {
    errors.push("sitemap: configured/unconfigured origin policy failed");
  }
  if (sitemap.includes("/__article-check/")) {
    errors.push("sitemap: test fixture route leaked");
  }
}

function checkMetadata({ file, html, route, root, origin, sitemap, errors }) {
  if (html.includes("/src/assets/")) {
    errors.push(`${route}: unresolved source asset URL`);
  }
  const canonical = html.match(canonicalPattern);
  const ids = [...html.matchAll(idPattern)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) {
    errors.push(`${route}: duplicate rendered id`);
  }
  const noindex = noindexPattern.test(html);
  const noindexInSitemap =
    noindex && canonical && sitemap.includes(`<loc>${canonical[1]}</loc>`);
  if (noindexInSitemap) {
    errors.push(`${route}: noindex page included in sitemap`);
  }
  if (draftFixturePattern.test(html)) {
    errors.push(`${route}: draft fixture content leaked into HTML`);
  }
  if (origin) {
    const path = file
      .replace(root, "")
      .replaceAll("\\", "/")
      .replace(indexFilePattern, "")
      .replace(notFoundFilePattern, "/404/");
    if (canonical?.[1] !== new URL(path, origin).href) {
      errors.push(`${route}: canonical does not match configured origin`);
    }
  } else if (canonical) {
    errors.push(`${route}: canonical invented without configured origin`);
  }
}

// Closed lightbox placeholders have no source and do not fetch a resource.
async function checkResources({ file, html, route, root, documents, errors }) {
  for (const [, attributeName, raw] of html.matchAll(resourcePattern)) {
    const url = new URL(raw.replaceAll("&amp;", "&"), localOrigin);
    if (url.origin !== localOrigin) {
      continue;
    }
    const target = raw.startsWith("#")
      ? resolve(file)
      : resolve(
          root,
          `.${url.pathname}`,
          url.pathname.endsWith("/") ? "index.html" : "",
        );
    try {
      await access(target);
      const isDocumentFragment =
        attributeName === "href" && url.hash && documents.has(target);
      if (isDocumentFragment) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!documents.get(target).includes(`id="${id}"`)) {
          errors.push(`${route}: broken fragment ${raw}`);
        }
      }
    } catch {
      errors.push(`${route}: missing local resource ${raw}`);
    }
  }
}

function checkStructure({ html, route, errors }) {
  if (!htmlLanguagePattern.test(html)) {
    errors.push(`${route}: html lang is missing`);
  }
  if (!titlePattern.test(html)) {
    errors.push(`${route}: title is missing or empty`);
  }
  if (!descriptionPattern.test(html)) {
    errors.push(`${route}: description is missing or empty`);
  }
  for (const landmark of ["header", "main", "footer"]) {
    const landmarkPattern = new RegExp(`<${landmark}(?:\\s|>)`, "g");
    const count = (html.match(landmarkPattern) ?? []).length;
    const invalidCount = landmark === "header" ? count < 1 : count !== 1;
    if (invalidCount) {
      errors.push(`${route}: expected site landmarks`);
    }
  }
  const headings = [...html.matchAll(headingPattern)].map((match) =>
    Number(match[1]),
  );
  if (headings.filter((level) => level === 1).length !== 1) {
    errors.push(`${route}: expected exactly one h1`);
  }
  headings.slice(1).forEach((level, index) => {
    if (level > headings[index] + 1) {
      errors.push(`${route}: heading level jumps from h${headings[index]}`);
    }
  });
}

async function checkImages({ html, route, root, errors }) {
  for (const [image] of html.matchAll(imagePattern)) {
    const label = attribute(image, "alt");
    const width = Number(attribute(image, "width"));
    const height = Number(attribute(image, "height"));
    const missingAlt = label === undefined && !altAttributePattern.test(image);
    if (missingAlt) {
      errors.push(`${route}: image is missing alt`);
    }
    const invalidDimensions =
      !Number.isInteger(width) ||
      width <= 0 ||
      !Number.isInteger(height) ||
      height <= 0;
    if (invalidDimensions) {
      errors.push(`${route}: image is missing intrinsic dimensions`);
    }
    const missingLoading =
      !brandLogoPattern.test(image) && !attribute(image, "loading");
    if (missingLoading) {
      errors.push(`${route}: non-brand image is missing loading policy`);
    }
    const srcset = attribute(image, "srcset");
    if (srcset) {
      for (const candidate of srcset.split(",")) {
        const url = candidate.trim().split(whitespacePattern)[0];
        if (!url.startsWith("/_astro/")) {
          continue;
        }
        try {
          await access(resolve(root, `.${url}`));
        } catch {
          errors.push(`${route}: optimized variant missing ${url}`);
        }
      }
    }
  }
}

function checkPageSafety({ file, html, route, errors }) {
  if (detailRoutePattern.test(file) && !hasValidLeadImage(html)) {
    errors.push(`${route}: expected one high-priority eager lead image`);
  }
  if (positiveTabindexPattern.test(html)) {
    errors.push(`${route}: positive tabindex harms keyboard order`);
  }
  if (unsafeHrefPattern.test(html)) {
    errors.push(`${route}: unsafe link scheme found`);
  }
}

const errors = [];
const root = process.argv[2] ?? "dist";
const origin = process.argv[3];
const files = await htmlFiles(root);
const documents = new Map(
  await Promise.all(
    files.map(async (file) => [resolve(file), await readFile(file, "utf8")]),
  ),
);
const sitemap = await readFile(`${root}/sitemap.xml`, "utf8");
checkSitemap(sitemap, origin, errors);
for (const file of files) {
  const html = documents.get(resolve(file));
  const route = file.replace(distPrefixPattern, "");
  const page = { file, html, route, root, origin, sitemap, documents, errors };
  checkMetadata(page);
  await checkResources(page);
  checkStructure(page);
  await checkImages(page);
  checkPageSafety(page);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Built quality checks passed for ${files.length} routes.`);
}
