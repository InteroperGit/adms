import type { Service, ServicesContent } from "@/types/catalog/services";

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

/** Advertise only existing, approved article routes to search engines. */
export function getPublishedServicePaths(content: ServicesContent) {
  return content.items
    .filter((service) => service.href && isServicePagePublished(service))
    .map((service) => service.href!);
}

export function getVisibleServices(content: ServicesContent, mode: SiteMode) {
  if (mode === "development") {
    return content.items;
  }
  return content.items.filter(isServicePagePublished);
}
