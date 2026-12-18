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
import type {
  ServiceCardConfig,
  ServiceCatalogItem,
} from "@/types/features/services/serviceCard";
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
  "data/content/data/site/data/services.json and " +
    "data/content/data/site/content/sections/services.json",
);
const entries = await getCollection("serviceArticles");
const articleById = new Map(entries.map((entry) => [entry.id, entry]));

// Compile MDX once and share its validated normalized blocks with all readers.
// Invalid or missing MDX is an error, never an implicit JSON fallback.
const items = await Promise.all(
  records.items.map(async (record) => {
    const source = record.article;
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
  "data/content/data/site/data/services.json and " +
    "data/content/data/site/content/sections/services.json",
);
services.items.forEach((service) =>
  assertPublicationPolicy(
    service.article.content,
    siteMode === "production" &&
      isServicePublished(services, service) &&
      service.article.status === "published"
      ? "published"
      : "draft",
    `service ${service.id}`,
  ),
);

/** Public cards require published services. */
export const publishedServices = services.items.filter((item) =>
  isServicePublished(services, item),
);

export const visibleServices = getVisibleServices(services, siteMode);

// Validate every reference before applying publication or caller selection.
export function buildServiceCards(
  cards: readonly ServiceCardConfig[],
  source: string,
  selected: readonly (typeof services.items)[number][] = visibleServices,
): ServiceCatalogItem[] {
  const known = new Map(services.items.map((item) => [item.id, item]));
  const visible = new Set(visibleServices.map((item) => item.id));
  const selectedIds = new Set(selected.map((item) => item.id));
  return cards.flatMap((card) => {
    const service = known.get(card.id);
    if (!service) {
      throw new Error(`${source}: Unknown service card: ${card.id}`);
    }
    if (!visible.has(card.id) || !selectedIds.has(card.id)) {
      return [];
    }
    return [
      {
        ...card,
        title: service.name,
        description: service.description,
      },
    ];
  });
}

export function toServiceCatalogItems(
  sourceItems: readonly (typeof services.items)[number][] = visibleServices,
): ServiceCatalogItem[] {
  return buildServiceCards(
    services.cards,
    "data/content/data/site/content/sections/services.json",
    sourceItems,
  );
}
