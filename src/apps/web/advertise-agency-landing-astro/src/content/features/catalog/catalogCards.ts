// Resolve article references after all catalog loaders have completed.
import { projectRecords, projects } from "./projects";
import { services, visibleServices, publishedServices } from "./services";
import {
  pricingExamples,
  visiblePricingExamples,
  publishedPricingExamples,
} from "./pricing";
import { businessSolutions } from "./businessSolutions";
import type {
  CatalogCardsBlock,
  ContentBlock,
} from "@/types/features/articles/contentBlocks";
import { isProjectPublished } from "@/validation/policies/projectPublication";
import { isServiceArticlePublished } from "@/validation/policies/servicePublication";
import { siteMode } from "@/content/settings/siteMode";

export function resolveCatalogCard(
  block: CatalogCardsBlock,
  recordId: string,
  source: string,
) {
  const all = {
    project: projectRecords,
    service: services.items,
    pricing: pricingExamples,
    businessSolution: businessSolutions,
  }[block.catalog];
  const visible = {
    project: projects,
    service: visibleServices,
    pricing: visiblePricingExamples,
    businessSolution: businessSolutions,
  }[block.catalog];
  const record = all.find((item) => String(item.id) === recordId);
  if (!record) {
    throw new Error(
      `Unknown catalog reference in ${source}: ${block.catalog} ${recordId}`,
    );
  }
  return visible.some((item) => String(item.id) === recordId);
}

export function assertCatalogReferences(
  blocks: ContentBlock[],
  source: string,
  published = false,
) {
  blocks.forEach((block) => {
    if (block.type === "catalog-cards") {
      const approved = {
        project: projectRecords.filter(isProjectPublished),
        service: publishedServices,
        pricing: publishedPricingExamples,
        businessSolution: businessSolutions,
      }[block.catalog];
      const productionVisible = {
        project: projectRecords.filter(
          (project) => project.status === "published",
        ),
        service: visibleServices,
        pricing: visiblePricingExamples,
        businessSolution: businessSolutions,
      }[block.catalog];
      block.recordIds.forEach((recordId) => {
        resolveCatalogCard(block, recordId, source);
        const availableInProduction = productionVisible.some(
          (item) => String(item.id) === recordId,
        );
        if (
          published &&
          availableInProduction &&
          !approved.some((item) => String(item.id) === recordId)
        ) {
          throw new Error(
            `Demo catalog reference in published ${source}: ${block.catalog} ${recordId}`,
          );
        }
      });
    }
  });
}

projectRecords.forEach((project) =>
  assertCatalogReferences(
    project.article.content,
    `project ${project.id}`,
    isProjectPublished(project),
  ),
);
services.items.forEach((service) =>
  assertCatalogReferences(
    service.article.content,
    `service ${service.id}`,
    isServiceArticlePublished(services, service, siteMode),
  ),
);
