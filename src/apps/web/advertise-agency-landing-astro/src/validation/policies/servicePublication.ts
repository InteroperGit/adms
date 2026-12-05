import type { SiteMode } from "../../types/site/site";
import type { Service, ServicesContent } from "../../types/catalog/services";
import { getVisibleBlocks, hasDemoBlocks } from "./blockPublication";

/** Share the agency publication decision across cards and article metadata. */
export function isServicePublished(content: ServicesContent, service: Service) {
  return (
    content.copyApproved &&
    service.confirmed &&
    service.copyApproved &&
    Boolean(service.image?.approved)
  );
}

/** A published category alone does not authorize indexing its draft article. */
export function isServiceArticlePublished(
  content: ServicesContent,
  service: Service,
  mode: SiteMode,
) {
  return (
    mode === "production" &&
    isServicePublished(content, service) &&
    service.article.approved &&
    getVisibleBlocks(service.article.content).length > 0 &&
    !hasDemoBlocks(service.article.content)
  );
}

/** Advertise only existing, approved article routes to search engines. */
export function getPublishedServicePaths(
  content: ServicesContent,
  mode: SiteMode,
) {
  return content.items
    .filter(
      (service) =>
        service.href && isServiceArticlePublished(content, service, mode),
    )
    .map((service) => service.href!);
}

/** Demonstration visibility does not change any agency approval flags. */
export function getVisibleServices(content: ServicesContent, mode: SiteMode) {
  if (mode === "development") {
    return content.items;
  }
  return content.items.filter((item) => isServicePublished(content, item));
}
