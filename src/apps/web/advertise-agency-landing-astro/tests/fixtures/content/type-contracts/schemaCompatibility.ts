// Compile schema outputs together with their plain browser domain contracts.
// These checks also load each schema's existing nested contract assertions.
import type { z } from "astro/zod";
import type {
  BusinessSolutionItem,
  BusinessSolutionsContent,
} from "@/types/catalog/businessSolutions";
import type {
  ContentBlock,
  TableOfContentsBlock,
} from "@/types/features/articles/contentBlocks";
import type { FaqContent, FaqItem } from "@/types/sections/faq";
import type { CarouselContent } from "@/types/media/imageCarousel";
import type { IntroductionContent } from "@/types/sections/introduction";
import type { Offers as DomainOffers } from "@/types/sections/offer";
import type { OrderInquiryContent } from "@/types/orderInquiry";
import type { OrderingProcessContent } from "@/types/sections/orderingProcess";
import type { PricingContent } from "@/types/catalog/pricing";
import type { ProductionAndGuaranteesData } from "@/types/sections/productionAndGuarantees";
import type { Project as DomainProject } from "@/types/catalog/projects";
import type { Review as DomainReview } from "@/types/sections/review";
import type { ServicesContent } from "@/types/catalog/services";
import type { Article } from "@/types/features/articles/article";
import type { AboutMediaItem } from "@/types/sections/about";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { businessSolutionsSchema } from "@/validation/catalog/businessSolutions";
import type { businessSolutionsContentSchema } from "@/validation/catalog/businessSolutions";
import type {
  contentBlockSchema,
  tableOfContentsBlock,
} from "@/validation/articles/contentBlocks";
import type { ContactSectionContent } from "@/types/site/site";
import type { contactsContentSchema } from "@/validation/sections/contacts";
import type { faqSchema, faqContentSchema } from "@/validation/sections/faq";
import type { carouselContentSchema } from "@/validation/media/imageCarousel";
import type { mediaItemSchema } from "@/validation/sections/aboutMedia";
import type { introductionSchema } from "@/validation/sections/introduction";
import type { offersSchema } from "@/validation/sections/offers";
import type { orderInquirySchema } from "@/validation/forms/orderInquiry";
import type { orderingProcessSchema } from "@/validation/sections/orderingProcess";
import type { pricingSchema } from "@/validation/catalog/pricing";
// prettier-ignore
import type { productionAndGuaranteesSchema }
  from '@/validation/sections/productionAndGuarantees';
import type { createProjectSchemas } from "@/validation/catalog/projects";
import type { reviewSchema } from "@/validation/sections/reviews";
import type { servicesSchema } from "@/validation/catalog/services";
// prettier-ignore
import type { serviceArticleSchema }
  from "@/validation/articles/serviceArticles";

export type Business = AssertContract<
  SameContract<z.output<typeof businessSolutionsSchema>, BusinessSolutionItem[]>
>;
export type BusinessSection = AssertContract<
  SameContract<
    z.output<typeof businessSolutionsContentSchema>,
    BusinessSolutionsContent
  >
>;
export type Blocks = AssertContract<
  SameContract<z.output<typeof contentBlockSchema>, ContentBlock>
>;
export type TableOfContents = AssertContract<
  SameContract<z.output<typeof tableOfContentsBlock>, TableOfContentsBlock>
>;
export type Faq = AssertContract<
  SameContract<z.output<typeof faqSchema>, FaqItem[]>
>;
export type FaqSection = AssertContract<
  SameContract<z.output<typeof faqContentSchema>, FaqContent>
>;
export type Carousel = AssertContract<
  SameContract<z.output<typeof carouselContentSchema>, CarouselContent>
>;
export type Introduction = AssertContract<
  SameContract<z.output<typeof introductionSchema>, IntroductionContent>
>;
export type Offers = AssertContract<
  SameContract<z.output<typeof offersSchema>, DomainOffers>
>;
export type Inquiry = AssertContract<
  SameContract<z.output<typeof orderInquirySchema>, OrderInquiryContent>
>;
export type Ordering = AssertContract<
  SameContract<z.output<typeof orderingProcessSchema>, OrderingProcessContent>
>;
export type Pricing = AssertContract<
  SameContract<z.output<typeof pricingSchema>, PricingContent>
>;
export type Production = AssertContract<
  SameContract<
    z.output<typeof productionAndGuaranteesSchema>,
    ProductionAndGuaranteesData
  >
>;
export type Project = AssertContract<
  SameContract<
    z.output<ReturnType<typeof createProjectSchemas>["projectSchema"]>,
    DomainProject
  >
>;
export type Review = AssertContract<
  SameContract<z.output<typeof reviewSchema>, DomainReview>
>;
export type Services = AssertContract<
  SameContract<z.output<typeof servicesSchema>, ServicesContent>
>;
export type ArticleContract = AssertContract<
  SameContract<z.output<typeof serviceArticleSchema>, Article>
>;

// Missing and surplus keys must fail the shared comparison helper itself.
type MissingComparison = SameContract<Pick<DomainReview, "id">, DomainReview>;
// @ts-expect-error Removing domain keys breaks compatibility.
export type Missing = AssertContract<MissingComparison>;
type ExtraShape = DomainReview & { accidental: string };
type ExtraComparison = SameContract<ExtraShape, DomainReview>;
// @ts-expect-error Surplus schema keys also break compatibility.
export type Extra = AssertContract<ExtraComparison>;

export type Media = AssertContract<
  SameContract<z.output<typeof mediaItemSchema>, AboutMediaItem>
>;

type MapFallback = z.output<typeof contactsContentSchema>["fallback"];
type FallbackWithExtra = MapFallback & { accidental?: string };
export type ExtraMapFallback = AssertContract<
  // @ts-expect-error Optional keys also count within the map fallback.
  SameContract<FallbackWithExtra, ContactSectionContent["fallback"]>
>;
