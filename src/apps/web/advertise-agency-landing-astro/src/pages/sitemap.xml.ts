// Generate the route map; service paths require article publication approval.
// The sitemap is empty-safe and omitted from indexing until a site is set.
import type { APIRoute } from "astro";
import { projects } from "@/content/features/catalog/projects";
import { services } from "@/content/features/catalog/services";
import { siteMode } from "@/content/settings/siteMode";
// prettier-ignore
import {
  getPublishedServicePaths,
} from "@/validation/policies/servicePublication";
// prettier-ignore
import {
  getPublishedProjectPaths,
} from "@/validation/policies/projectPublication";

const paths = [
  "/",
  "/projects/",
  "/privacy-policy/",
  "/terms-of-use/",
  ...getPublishedProjectPaths(projects),
  ...getPublishedServicePaths(services, siteMode),
];

function escapeXml(value: string): string {
  return value.replace(
    /[<>&'"]/g,
    (character) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? paths
        .map(
          (path) =>
            `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`,
        )
        .join("\n")
    : "";
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
  ]
    .filter(Boolean)
    .join("\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
