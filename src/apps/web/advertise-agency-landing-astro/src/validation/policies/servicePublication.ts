import type { Service, ServicesContent } from "@/types/catalog/services";
import type { SiteMode } from "@/types/site/site";

/** Share the agency publication decision across cards and article metadata. */
export function isServicePublished(service: Service) {
  return service.status === "published";
}

export function isServiceArticlePublished(service: Service) {
  return service.article.status === "published";
}

export function isServicePagePublished(service: Service): boolean {
  return isServicePublished(service) && isServiceArticlePublished(service);
}

function hasHref(service: Service): service is Service & { href: string } {
  return Boolean(service.href);
}

/** Advertise only existing, approved article routes to search engines. */
export function getPublishedServicePaths(content: ServicesContent) {
  return getVisibleServicePages(content, "production").map(
    (service) => service.href,
  );
}

export function getVisibleServices(content: ServicesContent, mode: SiteMode) {
  if (mode === "development") {
    return content.items;
  }
  return content.items.filter(isServicePagePublished);
}

/** Route generation also requires a destination, unlike catalog visibility. */
export function getVisibleServicePages(
  content: ServicesContent,
  mode: SiteMode,
) {
  return getVisibleServices(content, mode).filter(hasHref);
}
