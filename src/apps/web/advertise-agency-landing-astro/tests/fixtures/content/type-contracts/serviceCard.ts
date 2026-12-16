import type { ServiceCardProps } from "@/types/features/services/serviceCard";
import type { ServiceCardConfig } from "@/types/features/services/serviceCard";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCard";

export const minimal = {
  title: "Title",
  description: "Description",
} satisfies ServiceCardProps;
export const componentHeading = {
  ...minimal,
  headingLevel: 4,
} satisfies ServiceCardProps;
export const section = {
  ...minimal,
  layout: "action-right",
  action: {
    label: "Details",
    href: "/services/sample/",
    ariaLabel: "Details about sample",
    style: "filled",
  },
  variant: "light",
} satisfies ServiceCardProps;
export const presentation = {
  id: "sample",
  title: "Title",
  description: "Description",
  width: 1,
  height: 1,
  variant: section.variant,
  layout: section.layout,
  action: section.action,
} satisfies ServiceCatalogItem;
export const page = {
  id: "sample",
  width: 1,
  height: 1,
  action: { label: "Details", href: "/custom/", style: "ghost" },
  layout: "action-bottom",
} satisfies ServiceCardConfig;
export const configuredCatalogItem = {
  ...page,
  title: "Title",
  description: "Description",
} satisfies ServiceCatalogItem;
export const invalid = {
  ...minimal,
  // @ts-expect-error Unknown layouts are not supported.
  layout: "center",
} satisfies ServiceCardProps;
export const legacy = {
  ...minimal,
  // @ts-expect-error Style belongs inside action.
  actionStyle: "filled",
} satisfies ServiceCardProps;
export const invalidAction = {
  ...presentation,
  // @ts-expect-error Unknown action styles are not supported.
  action: { label: "Details", href: "/", style: "other" },
} satisfies ServiceCatalogItem;
