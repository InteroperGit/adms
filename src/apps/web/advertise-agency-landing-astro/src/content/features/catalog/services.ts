import dataContent from "@site-data/site/content/sections/services.json";
import dataMeta from "@site-data/site/data/services.json";
import { siteMode } from "@/content/settings/siteMode";
const data = { ...dataMeta, ...dataContent };
import { getCollection } from "astro:content";
import { render } from "astro:content";
import {
  createServiceRecordsSchema,
  createServicesSchema,
} from "@/validation/catalog/services";
import { serviceArticleSchema } from "@/validation/articles/serviceArticles";
import { parseContent } from "@/validation/core/parseContent";
import {
  getVisibleServices,
  isServicePagePublished,
} from "@/validation/policies/servicePublication";
import type {
  ServiceCardConfig,
  ServiceCatalogItem,
} from "@/types/features/services/serviceCard";
import { loadServiceArticleJson } from "@/content/loaders/serviceArticleJson";
import { resolveAuthoredArticle } from "@/content/loaders/authoredArticle";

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
    const article = await resolveAuthoredArticle({
      ownerId: record.id,
      source,
      entries: articleById,
      loadJson: () => {
        if (source.format !== "json" || !source.entry) {
          throw new Error(`Missing service article: ${record.id}`);
        }
        return loadServiceArticleJson(source.entry);
      },
      mismatchMessage: (id, entry) =>
        `Service article id mismatch: ${id} references ${entry}`,
      missingMessage: (id) => `Missing service article: ${id}`,
      loadMdxContent: async (entry) =>
        (await render(entry)).remarkPluginFrontmatter.content,
      parseMdx: (entry, content) =>
        parseContent(
          serviceArticleSchema,
          { ...entry.data, content },
          entry.filePath ?? entry.id,
        ),
    });
    return { ...record, article };
  }),
);

export const services = parseContent(
  createServicesSchema(servicePaths, siteMode),
  { ...records, items },
  "data/content/data/site/data/services.json and " +
    "data/content/data/site/content/sections/services.json",
);

/** Public cards require published services. */
export const publishedServices = services.items.filter((item) =>
  isServicePagePublished(item),
);

export const visibleServices = getVisibleServices(services, siteMode);

type CatalogService = (typeof services.items)[number];

function indexServices(items: readonly CatalogService[]) {
  return new Map(items.map((item) => [item.id, item] as const));
}

function indexServiceIds(items: readonly CatalogService[]) {
  return new Set(items.map((item) => item.id));
}

function resolveServiceCard(
  card: ServiceCardConfig,
  indexedServices: ReadonlyMap<string, CatalogService>,
  source: string,
) {
  const service = indexedServices.get(card.id);
  if (!service) {
    throw new Error(`${source}: Unknown service card: ${card.id}`);
  }
  return service;
}

function mapServiceCard(
  card: ServiceCardConfig,
  service: CatalogService,
): ServiceCatalogItem {
  return {
    ...card,
    title: service.name,
    description: service.description,
  };
}

// Validate every reference before applying publication or caller selection.
export function buildServiceCards(
  cards: readonly ServiceCardConfig[],
  source: string,
  selected: readonly (typeof services.items)[number][] = visibleServices,
): ServiceCatalogItem[] {
  const indexedServices = indexServices(services.items);
  const visibleIds = indexServiceIds(visibleServices);
  const selectedIds = indexServiceIds(selected);
  return cards.flatMap((card) => {
    const service = resolveServiceCard(card, indexedServices, source);
    if (!visibleIds.has(card.id) || !selectedIds.has(card.id)) {
      return [];
    }
    return [mapServiceCard(card, service)];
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
