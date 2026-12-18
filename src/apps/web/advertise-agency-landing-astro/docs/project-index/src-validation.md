# `src/validation/`

[Back to the project file index](project-index.md)

- [`src/validation/articles/contentBlocks.test.ts`](../../src/validation/articles/contentBlocks.test.ts)
  — Checks `content block contracts` and
  `accepts only safe local download paths`.
- [`src/validation/articles/contentBlocks.ts`](../../src/validation/articles/contentBlocks.ts)
  — Defines validation for `provenance`, `headingBlock`, `tableOfContentsBlock`,
  `paragraphBlock`.
- [`src/validation/articles/serviceArticles.test.ts`](../../src/validation/articles/serviceArticles.test.ts)
  — Checks `parses valid article metadata and JSON fallback content` and
  `parses stable MDX entries and rejects malformed entry names`.
- [`src/validation/articles/serviceArticles.ts`](../../src/validation/articles/serviceArticles.ts)
  — Defines validation for `serviceArticleMetadataSchema`,
  `serviceArticleSchema`, `serviceArticleSourceSchema`.
- [`src/validation/catalog/businessSolutions.test.ts`](../../src/validation/catalog/businessSolutions.test.ts)
  — Checks `enforces the business-solutions array contract` and
  `requires only heading and introduction for section content`.
- [`src/validation/catalog/businessSolutions.ts`](../../src/validation/catalog/businessSolutions.ts)
  — Defines validation for `businessSolutionsContentSchema`,
  `businessSolutionsSchema`, `BusinessSolutionsSchemaContract`,
  `BusinessSolutionsContentSchemaContract`.
- [`src/validation/catalog/pricing.test.ts`](../../src/validation/catalog/pricing.test.ts)
  — Checks `enforces the pricing root contract` and
  `requires complete demo copy and rejects unknown demo fields`.
- [`src/validation/catalog/pricing.ts`](../../src/validation/catalog/pricing.ts)
  — Defines validation for `pricingSchema`, `createPricingExamplesSchema`,
  `pricingExamplesSchema`, `PricingExamplesSchemaContract`.
- [`src/validation/catalog/projectCatalog.test.ts`](../../src/validation/catalog/projectCatalog.test.ts)
  — Checks `enforces the project-catalog root contract` and
  `parses the smallest valid page size`.
- [`src/validation/catalog/projectCatalog.ts`](../../src/validation/catalog/projectCatalog.ts)
  — Defines validation for `projectCatalogSchema`, `projectCatalogPageSchema`.
- [`src/validation/catalog/projects.test.ts`](../../src/validation/catalog/projects.test.ts)
  — Checks `enforces the project-record root contract` and
  `parses metadata, resolved projects and article source exports`.
- [`src/validation/catalog/projects.ts`](../../src/validation/catalog/projects.ts)
  — Defines validation for `projectIdSchema`, `projectArticleMetadataSchema`,
  `projectArticleSourceSchema`, `createProjectSchemas`.
- [`src/validation/catalog/serviceImage.test.ts`](../../src/validation/catalog/serviceImage.test.ts)
  — Checks `accepts approved media with valid dimensions and focal points`.
- [`src/validation/catalog/serviceImage.ts`](../../src/validation/catalog/serviceImage.ts)
  — Defines validation for `focalPoint`, `serviceImageSchema`,
  `CatalogImageSchemaContract`, `CatalogFocalPointSchemaContract`.
- [`src/validation/catalog/services.test.ts`](../../src/validation/catalog/services.test.ts)
  — Checks `enforces the service root contract` and
  `validates optional section card presentation settings`.
- [`src/validation/catalog/services.ts`](../../src/validation/catalog/services.ts)
  — Defines validation for `createServicesSchema`, `createServiceRecordsSchema`,
  `servicesSchema`, `ServicesSchemaContract`.
- [`src/validation/core/parseContent.test.ts`](../../src/validation/core/parseContent.test.ts)
  — Checks `parseContent` and `returns the parsed output for valid content`.
- [`src/validation/core/parseContent.ts`](../../src/validation/core/parseContent.ts)
  — Defines validation for `parseContent`.
- [`src/validation/core/provenance.test.ts`](../../src/validation/core/provenance.test.ts)
  — Checks `accepts valid provenance with real calendar dates`.
- [`src/validation/core/provenance.ts`](../../src/validation/core/provenance.ts)
  — Defines validation for `provenance`.
- [`src/validation/core/publicationStatus.test.ts`](../../src/validation/core/publicationStatus.test.ts)
  — Checks `accepts the shared publication states for all owning content`.
- [`src/validation/core/publicationStatus.ts`](../../src/validation/core/publicationStatus.ts)
  — Defines validation for `publicationStatusSchema`, `PublicationStatusOutput`.
- [`src/validation/core/shared.test.ts`](../../src/validation/core/shared.test.ts)
  — Checks `text and id schemas` and
  `accepts meaningful text and positive integer IDs`.
- [`src/validation/core/shared.ts`](../../src/validation/core/shared.ts) —
  Defines validation for `text`, `formattedText`, `id`, `isSafeUrl`.
- [`src/validation/features/services/serviceCard.test.ts`](../../src/validation/features/services/serviceCard.test.ts)
  — Checks `validates strict card configuration and dimensions`.
- [`src/validation/features/services/serviceCard.ts`](../../src/validation/features/services/serviceCard.ts)
  — Defines validation for `cardVariantSchema`, `cardTitleSizeSchema`,
  `cardLayoutSchema`, `cardActionStyleSchema`.
- [`src/validation/forms/articleContext.test.ts`](../../src/validation/forms/articleContext.test.ts)
  — Checks `resolves approved project and service ownership` and
  `rejects absent owners, unpublished pages and mismatched references`.
- [`src/validation/forms/articleContext.ts`](../../src/validation/forms/articleContext.ts)
  — Defines validation for `ArticleContext`, `getArticleFormRegistration`.
- [`src/validation/forms/orderFormRegistry.test.ts`](../../src/validation/forms/orderFormRegistry.test.ts)
  — Checks `rejects missing, unknown and mismatched categories`.
- [`src/validation/forms/orderFormRegistry.ts`](../../src/validation/forms/orderFormRegistry.ts)
  — Defines validation for `OrderFormContext`, `OrderFormRegistration`,
  `RegisteredFormId`, `GENERAL_ORDER_FORM_ID`.
- [`src/validation/forms/orderInquiry.test.ts`](../../src/validation/forms/orderInquiry.test.ts)
  — Checks `enforces the inquiry root contract` and
  `keeps shared contact fields under orderForm`.
- [`src/validation/forms/orderInquiry.ts`](../../src/validation/forms/orderInquiry.ts)
  — Defines validation for `orderInquirySchema`, `OrderInquirySchemaContract`.
- [`src/validation/media/icons.test.ts`](../../src/validation/media/icons.test.ts)
  — Checks `enforces the icons settings contract` and
  `rejects missing nested icons and unknown fields`.
- [`src/validation/media/icons.ts`](../../src/validation/media/icons.ts) —
  Defines validation for `iconsSchema`.
- [`src/validation/media/imageCarousel.test.ts`](../../src/validation/media/imageCarousel.test.ts)
  — Checks `image carousel contracts` and
  `accepts the versioned carousel fixture`.
- [`src/validation/media/imageCarousel.ts`](../../src/validation/media/imageCarousel.ts)
  — Defines validation for `safeCarouselUrl`, `carouselFocalPointSchema`,
  `carouselTextContrast`, `carouselPresentationSchema`.
- [`src/validation/policies/blockPublication.test.ts`](../../src/validation/policies/blockPublication.test.ts)
  — Checks `removes nested drafts, empty galleries and dangling note chains` and
  `requires explicit and inherited approval but permits demo copy`.
- [`src/validation/policies/blockPublication.ts`](../../src/validation/policies/blockPublication.ts)
  — Defines validation for `PublicationIssue`, `getVisibleBlocks`,
  `getPublicationIssues`, `assertPublicationPolicy`.
- [`src/validation/policies/pricingPublication.test.ts`](../../src/validation/policies/pricingPublication.test.ts)
  — Checks `requires every section, item and image approval for real prices` and
  `previews only demo entries with images, retaining false approvals`.
- [`src/validation/policies/pricingPublication.ts`](../../src/validation/policies/pricingPublication.ts)
  — Defines validation for `getPublishedPricingExamples`,
  `getVisiblePricingExamples`, `formatPricingPrice`.
- [`src/validation/policies/projectPublication.test.ts`](../../src/validation/policies/projectPublication.test.ts)
  — Checks
  `limits drafts to development and excludes nested demos from indexing` and
  `keeps published owners with nested demo media out of indexable routes`.
- [`src/validation/policies/projectPublication.ts`](../../src/validation/policies/projectPublication.ts)
  — Defines validation for `isProjectPublished`, `getVisibleProjects`,
  `getPublishedProjectPaths`, `getAvailableProjectCategories`.
- [`src/validation/policies/servicePublication.test.ts`](../../src/validation/policies/servicePublication.test.ts)
  — Checks
  `uses the service status for catalog visibility and the article for routes`
  and `requires approved article content and an existing route`.
- [`src/validation/policies/servicePublication.ts`](../../src/validation/policies/servicePublication.ts)
  — Defines validation for `isServicePublished`, `isServiceArticlePublished`,
  `getPublishedServicePaths`, `getVisibleServices`.
- [`src/validation/sections/about.test.ts`](../../src/validation/sections/about.test.ts)
  — Checks `enforces the about content contract` and
  `rejects malformed statistics and unknown fields`.
- [`src/validation/sections/about.ts`](../../src/validation/sections/about.ts) —
  Defines validation for `aboutSchema`.
- [`src/validation/sections/aboutMedia.test.ts`](../../src/validation/sections/aboutMedia.test.ts)
  — Checks `validates every media record and rejects duplicate ids` and
  `keeps About carousel settings under their own schema`.
- [`src/validation/sections/aboutMedia.ts`](../../src/validation/sections/aboutMedia.ts)
  — Defines validation for `mediaItemSchema`, `aboutMediaSchema`,
  `aboutSettingsSchema`.
- [`src/validation/sections/contacts.test.ts`](../../src/validation/sections/contacts.test.ts)
  — Checks `validates contacts with optional dark fallback media` and
  `requires valid fallback URLs and positive integer dimensions`.
- [`src/validation/sections/contacts.ts`](../../src/validation/sections/contacts.ts)
  — Defines validation for `contactsContentSchema`,
  `ContactsContentSchemaContract`.
- [`src/validation/sections/faq.test.ts`](../../src/validation/sections/faq.test.ts)
  — Checks `normalizes answers and preserves order` and
  `validates the section independently`.
- [`src/validation/sections/faq.ts`](../../src/validation/sections/faq.ts) —
  Defines validation for `faqSchema`, `faqContentSchema`, `FaqSchemaContract`,
  `FaqContentSchemaContract`.
- [`src/validation/sections/introduction.test.ts`](../../src/validation/sections/introduction.test.ts)
  — Checks `accepts minimal and configured introduction cards` and
  `enforces the introduction root contract`.
- [`src/validation/sections/introduction.ts`](../../src/validation/sections/introduction.ts)
  — Defines validation for `introductionSchema`, `IntroductionSchemaContract`.
- [`src/validation/sections/offers.test.ts`](../../src/validation/sections/offers.test.ts)
  — Checks `enforces the offers root contract` and
  `parses offer exports and supplies presentation and timing defaults`.
- [`src/validation/sections/offers.ts`](../../src/validation/sections/offers.ts)
  — Defines validation for `offerFocalPointSchema`, `offerPresentationSchema`,
  `offerTextContrast`, `offerSchema`.
- [`src/validation/sections/orderingProcess.test.ts`](../../src/validation/sections/orderingProcess.test.ts)
  — Checks `enforces the ordering-process root contract` and
  `parses the versioned five-step fixture`.
- [`src/validation/sections/orderingProcess.ts`](../../src/validation/sections/orderingProcess.ts)
  — Defines validation for `orderingProcessSchema`,
  `OrderingProcessSchemaContract`.
- [`src/validation/sections/productionAndGuarantees.test.ts`](../../src/validation/sections/productionAndGuarantees.test.ts)
  — Checks `validates the configured inquiry destination` and
  `accepts each guarantee icon and rejects unsupported paths`.
- [`src/validation/sections/productionAndGuarantees.ts`](../../src/validation/sections/productionAndGuarantees.ts)
  — Defines validation for `productionAndGuaranteesContentSchema`,
  `productionAndGuaranteesSchema`, `ProductionAndGuaranteesSchemaContract`,
  `ProductionAndGuaranteesContentSchemaContract`.
- [`src/validation/sections/reviews.test.ts`](../../src/validation/sections/reviews.test.ts)
  — Checks `validates the review action and rejects unsafe destinations` and
  `validates the review placeholder contract`.
- [`src/validation/sections/reviews.ts`](../../src/validation/sections/reviews.ts)
  — Defines validation for `reviewSchema`, `reviewsSchema`,
  `reviewsContentSchema`, `ReviewSchemaContract`.
- [`src/validation/site/actionRail.test.ts`](../../src/validation/site/actionRail.test.ts)
  — Checks `applies the minimum reminder interval` and
  `accepts configured intervals of at least thirty seconds`.
- [`src/validation/site/actionRail.ts`](../../src/validation/site/actionRail.ts)
  — Defines validation for `actionRailConfigSchema`, `ActionRailConfigContract`.
- [`src/validation/site/legal.test.ts`](../../src/validation/site/legal.test.ts)
  — Checks `enforces legal document and optional list contracts` and
  `rejects malformed sections and unknown fields`.
- [`src/validation/site/legal.ts`](../../src/validation/site/legal.ts) — Defines
  validation for `legalDocumentSchema`.
- [`src/validation/site/notFound.test.ts`](../../src/validation/site/notFound.test.ts)
  — Checks `notFoundSchema` and `accepts the fixture`.
- [`src/validation/site/notFound.ts`](../../src/validation/site/notFound.ts) —
  Defines validation for `notFoundSchema`.
- [`src/validation/site/services.test.ts`](../../src/validation/site/services.test.ts)
  — Checks `validates page status and strict card settings`.
- [`src/validation/site/services.ts`](../../src/validation/site/services.ts) —
  Defines validation for `servicesPageSchema`, `ServicesPageContract`.
- [`src/validation/site/site.test.ts`](../../src/validation/site/site.test.ts) —
  Checks `validates each physical site JSON node and the assembled config` and
  `validates mobile bottom navigation icon identifiers`.
- [`src/validation/site/site.ts`](../../src/validation/site/site.ts) — Defines
  validation for `imageSchema`, `sectionSchema`, `linkSchema`,
  `siteSettingsSchema`.
