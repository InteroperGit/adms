import type {
  ServicePromoCardContent,
  ServicePromoCardProps,
} from "@/types/features/services/servicePromoCard";
import type { ServicesPageCard } from "@/types/site/services";
import type { ServicePresentation } from "@/types/catalog/services";

export const minimal = {
  title: "Title",
  description: "Description",
} satisfies ServicePromoCardProps;
export const componentHeading = {
  ...minimal,
  headingLevel: 4,
} satisfies ServicePromoCardProps;
export const section = {
  ...minimal,
  cardStyle: "text",
  layout: "action-right",
  actionStyle: "filled",
  variant: "light",
} satisfies ServicePromoCardContent;
export const invalidSectionHeading = {
  ...minimal,
  // @ts-expect-error Heading level belongs to the component, not section content.
  headingLevel: 2,
} satisfies ServicePromoCardContent;
export const presentation = {
  width: 1,
  height: 1,
  ...section,
} satisfies ServicePresentation;
export const page = {
  id: "sample",
  name: "Name",
  description: "Description",
  titleSize: "small",
  wide: false,
  copyApproved: false,
  layout: "action-bottom",
} satisfies ServicesPageCard;
export const invalid = {
  ...minimal,
  // @ts-expect-error Unknown layouts are not supported.
  layout: "center",
} satisfies ServicePromoCardProps;
