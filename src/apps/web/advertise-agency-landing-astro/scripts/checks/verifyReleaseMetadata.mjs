// Verify production origins and metadata for every generated project route.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../..", import.meta.url);
const siteUrl = process.env.PUBLIC_SITE_URL?.trim();
if (!siteUrl) {
  throw new Error("PUBLIC_SITE_URL is required for release verification");
}

const origin = new URL(siteUrl);
if (origin.protocol !== "https:") {
  throw new Error("PUBLIC_SITE_URL must use HTTPS");
}
if (origin.pathname !== "/" || origin.search || origin.hash) {
  throw new Error("PUBLIC_SITE_URL must contain only an HTTPS origin");
}

const fixedRoutes = [
  "index.html",
  "privacy-policy/index.html",
  "terms-of-use/index.html",
  "services/index.html",
];
const serviceRoot = new URL("dist/services/", root);
let serviceEntries = [];
try {
  serviceEntries = await readdir(serviceRoot, { withFileTypes: true });
} catch (error) {
  if (error.code !== "ENOENT") {
    throw error;
  }
}
const serviceRoutes = serviceEntries
  .filter((entry) => entry.isDirectory())
  .map((entry) => `services/${entry.name}/index.html`);
const projectRoot = new URL("dist/projects/", root);
let projectEntries = [];
try {
  projectEntries = await readdir(projectRoot, { withFileTypes: true });
} catch (error) {
  if (error.code !== "ENOENT") {
    throw error;
  }
}
const projectRoutes = projectEntries
  .filter((entry) => entry.isDirectory() && /^\d+$/.test(entry.name))
  .map((entry) => `projects/${entry.name}/index.html`);
const routes = [...fixedRoutes, ...serviceRoutes, ...projectRoutes];
const expectedOrigin = origin.href;
const errors = [];

function meta(html, pattern, label, route) {
  if (!pattern.test(html)) {
    errors.push(`${route}: missing ${label}`);
  }
}

function routePath(route) {
  if (route === "index.html") {
    return "/";
  }
  return `/${route.replace(/\/index\.html$/, "")}/`;
}

for (const route of routes) {
  const html = await readFile(new URL(join("dist", route), root), "utf8");
  const canonical = new URL(routePath(route), origin).href;
  meta(
    html,
    new RegExp(`<link rel="canonical" href="${canonical}"`),
    "canonical URL",
    route,
  );
  meta(
    html,
    new RegExp(`<meta property="og:url" content="${canonical}"`),
    "Open Graph URL",
    route,
  );
  meta(html, /<meta name="description" content="[^"]+"/, "description", route);
}

const robots = await readFile(new URL("dist/robots.txt", root), "utf8");
if (!robots.includes(`Sitemap: ${new URL("sitemap.xml", origin).href}`)) {
  errors.push("robots.txt: missing production sitemap");
}
const sitemap = await readFile(new URL("dist/sitemap.xml", root), "utf8");
if (!sitemap.includes(expectedOrigin)) {
  errors.push("sitemap.xml: wrong origin");
}
const generatedProjectRoutes = new Set(projectRoutes);
const sitemapProjectRoutes = new Set();
for (const match of sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
  let location;
  try {
    location = new URL(match[1]);
  } catch {
    continue;
  }
  if (location.origin !== origin.origin) {
    continue;
  }
  const projectMatch = location.pathname.match(/^\/projects\/(\d+)\/$/);
  if (projectMatch) {
    sitemapProjectRoutes.add(`projects/${projectMatch[1]}/index.html`);
  }
}
for (const route of projectRoutes) {
  const path = routePath(route);
  if (!sitemap.includes(new URL(path, origin).href)) {
    errors.push(`sitemap.xml: missing generated project ${path}`);
  }
}
for (const route of sitemapProjectRoutes) {
  if (!generatedProjectRoutes.has(route)) {
    errors.push(`sitemap.xml: missing generated page ${route}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Release metadata verified for ${expectedOrigin}`);
}
