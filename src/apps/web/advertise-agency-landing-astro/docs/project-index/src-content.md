# `src/content/`

[Back to the project file index](project-index.md)

- [`src/content/common/index.test.ts`](../../src/content/common/index.test.ts) —
  Checks `exports content`.
- [`src/content/common/index.ts`](../../src/content/common/index.ts) — Provides
  content through `./orderInquiry`.
- [`src/content/common/orderInquiry.test.ts`](../../src/content/common/orderInquiry.test.ts)
  — Checks `exports authored copy, field settings and disabled delivery` and
  `rejects missing required inquiry copy at the export boundary`.
- [`src/content/common/orderInquiry.ts`](../../src/content/common/orderInquiry.ts)
  — Provides content through `orderInquiry`.
- [`src/content/features/catalog/businessSolutions.test.ts`](../../src/content/features/catalog/businessSolutions.test.ts)
  — Checks `preserves authored business solution copy and media`.
- [`src/content/features/catalog/businessSolutions.ts`](../../src/content/features/catalog/businessSolutions.ts)
  — Provides content through `businessSolutions`, `businessSolutionsContent`.
- [`src/content/features/catalog/catalogCards.test.ts`](../../src/content/features/catalog/catalogCards.test.ts)
  — Checks `hides known drafts and reports unknown references with their source`
  and `rejects demo cards in published articles`.
- [`src/content/features/catalog/catalogCards.ts`](../../src/content/features/catalog/catalogCards.ts)
  — Provides content through `resolveCatalogCard`, `assertCatalogReferences`.
- [`src/content/features/catalog/index.test.ts`](../../src/content/features/catalog/index.test.ts)
  — Checks `exposes the catalog API used by article cards`.
- [`src/content/features/catalog/index.ts`](../../src/content/features/catalog/index.ts)
  — Provides content through `./businessSolutions`, `./catalogCards`,
  `./pricing`, `./projectCategories`.
- [`src/content/features/catalog/pricing.test.ts`](../../src/content/features/catalog/pricing.test.ts)
  — Checks `accepts a link to a published project`.
- [`src/content/features/catalog/pricing.ts`](../../src/content/features/catalog/pricing.ts)
  — Provides content through `pricing`, `pricingExamples`,
  `publishedPricingExamples`, `visiblePricingExamples`.
- [`src/content/features/catalog/projectCategories.test.ts`](../../src/content/features/catalog/projectCategories.test.ts)
  — Checks `looks up configured categories and ignores unknown IDs` and
  `reports duplicate slugs at the offending registry index`.
- [`src/content/features/catalog/projectCategories.ts`](../../src/content/features/catalog/projectCategories.ts)
  — Provides content through `projectCategories`, `getProjectCategory`,
  `ProjectCategorySchemaContract`.
- [`src/content/features/catalog/projects.test.ts`](../../src/content/features/catalog/projects.test.ts)
  — Checks `resolves article formats and hides draft categories` and
  `loads named and anonymized client labels without attribution`.
- [`src/content/features/catalog/projects.ts`](../../src/content/features/catalog/projects.ts)
  — Provides content through `projectRecords`, `projects`,
  `availableProjectCategories`.
- [`src/content/features/catalog/services.test.ts`](../../src/content/features/catalog/services.test.ts)
  — Checks `builds cards in configured order from visible service data` and
  `filters production cards by service status`.
- [`src/content/features/catalog/services.ts`](../../src/content/features/catalog/services.ts)
  — Provides content through `services`, `publishedServices`, `visibleServices`,
  `buildServiceCards`.
- [`src/content/loaders/contentPaths.mjs`](../../src/content/loaders/contentPaths.mjs)
  — Provides content through `getContentPaths`, `contentPaths`,
  `resolveContentPath`.
- [`src/content/loaders/contentPaths.test.ts`](../../src/content/loaders/contentPaths.test.ts)
  — Checks `derives site and article paths from one content root` and
  `allows site and article roots to move independently`.
- [`src/content/loaders/index.mjs`](../../src/content/loaders/index.mjs) —
  Provides content through `./contentPaths.mjs`, `remarkContentBlocks`,
  `./mdxBlocks.mjs`.
- [`src/content/loaders/isolateLoaderRoot.test.ts`](../../src/content/loaders/isolateLoaderRoot.test.ts)
  — Checks `clears cached entries only when the source root changes` and
  `retries the cache reset if loading fails`.
- [`src/content/loaders/isolateLoaderRoot.ts`](../../src/content/loaders/isolateLoaderRoot.ts)
  — Provides content through `isolateLoaderRoot`.
- [`src/content/loaders/mdxBlocks.mjs`](../../src/content/loaders/mdxBlocks.mjs)
  — Provides content through `blockComponentTypes`, `collectMdxBlocks`,
  `remarkContentBlocks`.
- [`src/content/loaders/serviceArticleJson.test.ts`](../../src/content/loaders/serviceArticleJson.test.ts)
  — Checks
  `reads and validates the fixture from the configured service directory` and
  `reports syntax, metadata and block errors with the source file`.
- [`src/content/loaders/serviceArticleJson.ts`](../../src/content/loaders/serviceArticleJson.ts)
  — Provides content through `loadServiceArticleJson`.
- [`src/content/media/icons.test.ts`](../../src/content/media/icons.test.ts) —
  Checks `exports the configured top-level and nested icon keys` and
  `reports the source of invalid icon settings`.
- [`src/content/media/icons.ts`](../../src/content/media/icons.ts) — Provides
  content through `icons`.
- [`src/content/media/index.test.ts`](../../src/content/media/index.test.ts) —
  Checks `exports content`.
- [`src/content/media/index.ts`](../../src/content/media/index.ts) — Provides
  content through `./icons`.
- [`src/content/pages/legal.test.ts`](../../src/content/pages/legal.test.ts) —
  Checks `pairs each legal export with its matching authored document`.
- [`src/content/pages/legal.ts`](../../src/content/pages/legal.ts) — Provides
  content through `privacyPolicy`, `termsOfUse`.
- [`src/content/pages/notFound.test.ts`](../../src/content/pages/notFound.test.ts)
  — Checks `loads validated 404 content`.
- [`src/content/pages/notFound.ts`](../../src/content/pages/notFound.ts) —
  Provides content through `notFound`.
- [`src/content/pages/services.test.ts`](../../src/content/pages/services.test.ts)
  — Checks `passes page card order and source to the common builder` and
  `rejects invalid page status before building cards`.
- [`src/content/pages/services.ts`](../../src/content/pages/services.ts) —
  Provides content through `servicesPage`, `visiblePageCatalogItems`.
- [`src/content/sections/about.test.ts`](../../src/content/sections/about.test.ts)
  — Checks `exports the authored descriptions, stats and icon` and
  `reports the source of invalid carousel settings`.
- [`src/content/sections/about.ts`](../../src/content/sections/about.ts) —
  Provides content through `aboutCarouselOptions`, `about`, `aboutMedia`.
- [`src/content/sections/contacts.test.ts`](../../src/content/sections/contacts.test.ts)
  — Checks `provides the contact section labels`.
- [`src/content/sections/contacts.ts`](../../src/content/sections/contacts.ts) —
  Provides content through `contactsSection`.
- [`src/content/sections/faq.test.ts`](../../src/content/sections/faq.test.ts) —
  Checks `exports normalized questions in authored order`.
- [`src/content/sections/faq.ts`](../../src/content/sections/faq.ts) — Provides
  content through `faq`, `faqContent`.
- [`src/content/sections/index.test.ts`](../../src/content/sections/index.test.ts)
  — Checks `exports section content`.
- [`src/content/sections/index.ts`](../../src/content/sections/index.ts) —
  Provides content through `./about`, `./introduction`, `./faq`, `./offers`.
- [`src/content/sections/introduction.test.ts`](../../src/content/sections/introduction.test.ts)
  — Checks `exports introduction copy and delegates ordered card settings` and
  `rejects an unsupported action at the export boundary`.
- [`src/content/sections/introduction.ts`](../../src/content/sections/introduction.ts)
  — Provides content through `introduction`, `visibleIntroductionCards`.
- [`src/content/sections/offers.test.ts`](../../src/content/sections/offers.test.ts)
  — Checks `exports normalized offers with source IDs and order` and
  `filters disabled offers without reordering enabled items`.
- [`src/content/sections/offers.ts`](../../src/content/sections/offers.ts) —
  Provides content through `offers`, `enabledOffers`.
- [`src/content/sections/orderingProcess.test.ts`](../../src/content/sections/orderingProcess.test.ts)
  — Checks `exports step IDs and authored order with nullable approval source`
  and `rejects a step missing required description`.
- [`src/content/sections/orderingProcess.ts`](../../src/content/sections/orderingProcess.ts)
  — Provides content through `orderingProcess`.
- [`src/content/sections/productionAndGuarantees.test.ts`](../../src/content/sections/productionAndGuarantees.test.ts)
  — Checks `rejects missing interface text in the content file` and
  `exports authored item IDs, order and optional empty photos`.
- [`src/content/sections/productionAndGuarantees.ts`](../../src/content/sections/productionAndGuarantees.ts)
  — Provides content through `productionAndGuaranteesContent`,
  `productionAndGuarantees`.
- [`src/content/sections/projects.test.ts`](../../src/content/sections/projects.test.ts)
  — Checks `exports the configured positive page size` and
  `exports the configured catalog page copy`.
- [`src/content/sections/projects.ts`](../../src/content/sections/projects.ts) —
  Provides content through `projectCatalogSettings`, `projectCatalogPage`,
  `projectSection`.
- [`src/content/sections/reviews.test.ts`](../../src/content/sections/reviews.test.ts)
  — Checks `exports review IDs and authored copy in source order` and
  `rejects a review missing required text`.
- [`src/content/sections/reviews.ts`](../../src/content/sections/reviews.ts) —
  Provides content through `reviews`, `reviewsSection`.
- [`src/content/settings/about.ts`](../../src/content/settings/about.ts) —
  Provides content through `aboutCarouselOptions`.
- [`src/content/settings/home.ts`](../../src/content/settings/home.ts) —
  Provides content through `homeSections`.
- [`src/content/settings/icons.ts`](../../src/content/settings/icons.ts) —
  Provides content through `icons`.
- [`src/content/settings/integrations.ts`](../../src/content/settings/integrations.ts)
  — Provides content through `integrations`.
- [`src/content/settings/navigation.ts`](../../src/content/settings/navigation.ts)
  — Provides content through `navigation`.
- [`src/content/settings/site.test.ts`](../../src/content/settings/site.test.ts)
  — Checks `looks up arbitrary breadcrumbs and reports missing keys`.
- [`src/content/settings/site.ts`](../../src/content/settings/site.ts) —
  Provides content through `siteSettings`, `getBreadcrumb`.
- [`src/content/settings/siteMode.test.ts`](../../src/content/settings/siteMode.test.ts)
  — Checks `rejects an invalid mode`.
- [`src/content/settings/siteMode.ts`](../../src/content/settings/siteMode.ts) —
  Provides content through `resolveSiteMode`, `siteMode`.
- [`src/content/site.test.ts`](../../src/content/site.test.ts) — Checks
  `reports the site settings source when validation fails` and
  `reports the navigation source when validation fails`.
- [`src/content/site.ts`](../../src/content/site.ts) — Provides content through
  `site`.
