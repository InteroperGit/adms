import type {
  ServiceCardContent,
  ServiceCardProps,
} from "@/types/features/services/serviceCard";
import type { ServicesPageCard } from "@/types/site/services";
import type { ServiceCatalogCardConfig } from "@/types/features/services/serviceCatalog";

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
  actionStyle: "filled",
  variant: "light",
} satisfies ServiceCardContent;
export const invalidSectionHeading = {
  ...minimal,
  // @ts-expect-error Heading level belongs to the component, not section content.
  headingLevel: 2,
} satisfies ServiceCardContent;
export const presentation = {
  width: 1,
  height: 1,
  variant: section.variant,
  layout: section.layout,
  actionStyle: section.actionStyle,
  action: { label: "Details", href: "/services/sample/" },
} satisfies ServiceCatalogCardConfig;
export const page = {
  id: "sample",
  title: "Title",
  description: "Description",
  titleSize: "small",
  width: 1,
  height: 1,
  copyApproved: false,
  layout: "action-bottom",
} satisfies ServicesPageCard;
export const invalid = {
  ...minimal,
  // @ts-expect-error Unknown layouts are not supported.
  layout: "center",
} satisfies ServiceCardProps;
