import dataContent from "@site-data/site/content/sections/services.json";
import dataMeta from "@site-data/site/data/services.json";
import { siteMode } from "@/content/settings/siteMode";
const data = { ...dataMeta, ...dataContent };
import { getCollection, render } from "astro:content";
import {
  createServiceRecordsSchema,
  createServicesSchema,
} from "@/validation/catalog/services";
import { serviceArticleSchema } from "@/validation/articles/serviceArticles";
import { parseContent } from "@/validation/core/parseContent";
import {
  getVisibleServices,
  isServicePublished,
} from "@/validation/policies/servicePublication";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";
import { loadServiceArticleJson } from "@/content/loaders/serviceArticleJson";
// prettier-ignore
import {
  assertPublicationPolicy,
} from "@/validation/policies/blockPublication";

// The dynamic route is backed by catalog IDs, so route validation can happen
// without importing or scanning page modules and without a loader cycle.
const servicePaths = data.items.flatMap((item) =>
  typeof item.href === "string" ? [item.href] : [],
);
const records = parseContent(
  createServiceRecordsSchema(servicePaths, siteMode),
  data,
  "data/content/data/site/data/services.json",
);
const entries = await getCollection("serviceArticles");
const articleById = new Map(entries.map((entry) => [entry.id, entry]));

// Compile MDX once and share its validated normalized blocks with all readers.
// Invalid or missing MDX is an error, never an implicit JSON fallback.
const items = await Promise.all(
  records.items.map(async (record) => {
    const source = record.article;
    if ("content" in source) {
      const { format: _format, reason: _reason, ...article } = source;
      return { ...record, article };
    }
    if (source.entry !== record.id) {
      throw new Error(
        `Service article id mismatch: ${record.id} references ${source.entry}`,
      );
    }
    if (source.format === "json") {
      const article = await loadServiceArticleJson(source.entry);
      return { ...record, article };
    }
    const entry = articleById.get(source.entry);
    if (!entry) {
      throw new Error(`Missing service article: ${record.id}`);
    }
    const { remarkPluginFrontmatter } = await render(entry);
    const article = parseContent(
      serviceArticleSchema,
      {
        ...entry.data,
        content: remarkPluginFrontmatter.content,
      },
      entry.filePath ?? entry.id,
    );
    return { ...record, article };
  }),
);

export const services = parseContent(
  createServicesSchema(servicePaths, siteMode),
  { ...records, items },
  "data/content/data/site/data/services.json",
);
services.items.forEach((service) =>
  assertPublicationPolicy(
    service.article.content,
    siteMode === "production" &&
      isServicePublished(services, service) &&
      service.article.approved
      ? "published"
      : "demo",
    `service ${service.id}`,
  ),
);

/** Public cards require confirmed claims and approved copy. */
export const publishedServices = services.items.filter((item) =>
  isServicePublished(services, item),
);

export const visibleServices = getVisibleServices(services, siteMode);

export function toServiceCatalogItems(
  sourceItems: readonly (typeof services.items)[number][] = services.items,
): ServiceCatalogItem[] {
  const selectedIds = new Set(sourceItems.map((service) => service.id));
  return services.cards.filter((card) => selectedIds.has(card.id));
}
