# `src/components/sections/`

[Back to the project file index](project-index.md)

- [`src/components/sections/about/AboutIntroduction.astro`](../../src/components/sections/about/AboutIntroduction.astro)
  — Renders About Introduction using `@/components/ui/Button.astro`,
  `@/components/ui/Badge.astro`, `@/components/ui/Heading.astro`.
- [`src/components/sections/about/AboutIntroduction.test.ts`](../../src/components/sections/about/AboutIntroduction.test.ts)
  — Checks `renders agency copy and only configured section actions` and
  `renders the projects action with outline styling`.
- [`src/components/sections/about/AboutProcessCard.astro`](../../src/components/sections/about/AboutProcessCard.astro)
  — Renders About Process Card from component props.
- [`src/components/sections/about/AboutProcessCard.test.ts`](../../src/components/sections/about/AboutProcessCard.test.ts)
  — Checks `renders ordered authored steps and the strapline`.
- [`src/components/sections/about/AboutSection.astro`](../../src/components/sections/about/AboutSection.astro)
  — Renders About Section using `@/components/ui/Section.astro`,
  `@/components/ui/Stats.astro`, `./AboutIntroduction.astro`,
  `./AboutProcessCard.astro`.
- [`src/components/sections/about/AboutSection.test.ts`](../../src/components/sections/about/AboutSection.test.ts)
  — Checks `connects its heading and renders statistics and the process panel`.
- [`src/components/sections/business-solutions/BusinessSolutionCard.astro`](../../src/components/sections/business-solutions/BusinessSolutionCard.astro)
  — Renders Business Solution Card using `@/components/ui/Card.astro`,
  `@/components/ui/Button.astro`, `@/components/ui/Link.astro`,
  `./media/BusinessSolutionGallery.astro`.
- [`src/components/sections/business-solutions/BusinessSolutionCard.test.ts`](../../src/components/sections/business-solutions/BusinessSolutionCard.test.ts)
  — Checks `renders the labelled solution and its inquiry action` and
  `requires name and evidence for customer attribution`.
- [`src/components/sections/business-solutions/BusinessSolutionsSection.astro`](../../src/components/sections/business-solutions/BusinessSolutionsSection.astro)
  — Renders Business Solutions Section using `@/components/ui/Section.astro`,
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `./BusinessSolutionCard.astro`.
- [`src/components/sections/business-solutions/BusinessSolutionsSection.test.ts`](../../src/components/sections/business-solutions/BusinessSolutionsSection.test.ts)
  — Checks `renders ordered solutions, captions and inquiry actions`.
- [`src/components/sections/business-solutions/media/BusinessSolutionGallery.astro`](../../src/components/sections/business-solutions/media/BusinessSolutionGallery.astro)
  — Renders Business Solution Gallery using
  `@/components/ui/carousel/image-carousel/ImageCarousel.astro`,
  `@/components/ui/carousel/image-carousel/ImageCarouselSlide.astro`.
- [`src/components/sections/business-solutions/media/BusinessSolutionGallery.test.ts`](../../src/components/sections/business-solutions/media/BusinessSolutionGallery.test.ts)
  — Checks `renders the labelled carousel and rights caption` and
  `names each enabled carousel from its solution`.
- [`src/components/sections/contacts/ContactsMap.astro`](../../src/components/sections/contacts/ContactsMap.astro)
  — Renders Contacts Map using `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/sections/contacts/ContactsMap.test.ts`](../../src/components/sections/contacts/ContactsMap.test.ts)
  — Checks `renders a lazy iframe with its accessible name when enabled` and
  `renders the sized image fallback when the map is disabled`.
- [`src/components/sections/contacts/ContactsSection.astro`](../../src/components/sections/contacts/ContactsSection.astro)
  — Renders Contacts Section using
  `@/components/features/contacts/ContactInfo.astro`,
  `@/components/ui/Section.astro`,
  `@/components/sections/contacts/ContactsMap.astro`.
- [`src/components/sections/contacts/ContactsSection.test.ts`](../../src/components/sections/contacts/ContactsSection.test.ts)
  — Checks `renders contact links and the configured map branch`.
- [`src/components/sections/faq/FaqSection.astro`](../../src/components/sections/faq/FaqSection.astro)
  — Renders Faq Section using `@/components/ui/Section.astro`,
  `@/components/features/faq/Faq.astro`.
- [`src/components/sections/faq/FaqSection.test.ts`](../../src/components/sections/faq/FaqSection.test.ts)
  — Checks `shows draft answers in live mode` and
  `keeps anchors for approved and draft answers in production`.
- [`src/components/sections/index.ts`](../../src/components/sections/index.ts) —
  Exposes `sectionComponents`.
- [`src/components/sections/introduction/IntroductionLocation.astro`](../../src/components/sections/introduction/IntroductionLocation.astro)
  — Renders Introduction Location using `@/components/ui/Badge.astro`.
- [`src/components/sections/introduction/IntroductionLocation.test.ts`](../../src/components/sections/introduction/IntroductionLocation.test.ts)
  — Checks `renders the location in a badge`.
- [`src/components/sections/introduction/IntroductionSection.astro`](../../src/components/sections/introduction/IntroductionSection.astro)
  — Renders Introduction Section using `@/components/ui/Heading.astro`,
  `@/components/ui/Button.astro`, `./IntroductionLocation.astro`,
  `@/components/features/services/ServicesCatalog.astro`.
- [`src/components/sections/introduction/IntroductionSection.test.ts`](../../src/components/sections/introduction/IntroductionSection.test.ts)
  — Checks `renders the introduction actions and one details link per card`.
- [`src/components/sections/offers-carousel/CarouselCard.astro`](../../src/components/sections/offers-carousel/CarouselCard.astro)
  — Renders Carousel Card using `@/components/ui/Button.astro`.
- [`src/components/sections/offers-carousel/CarouselCard.test.ts`](../../src/components/sections/offers-carousel/CarouselCard.test.ts)
  — Checks `renders the image and link without an extra caption plate` and
  `selects the mobile artwork below the tablet breakpoint`.
- [`src/components/sections/offers-carousel/OffersCarouselSection.astro`](../../src/components/sections/offers-carousel/OffersCarouselSection.astro)
  — Renders Offers Carousel Section using `./OffersCarouselView.astro`,
  `@/components/ui/Section.astro`.
- [`src/components/sections/offers-carousel/OffersCarouselSection.test.ts`](../../src/components/sections/offers-carousel/OffersCarouselSection.test.ts)
  — Checks `renders enabled offers through the feature carousel` and
  `omits the section when offers are disabled`.
- [`src/components/sections/offers-carousel/OffersCarouselView.astro`](../../src/components/sections/offers-carousel/OffersCarouselView.astro)
  — Renders Offers Carousel View using
  `@/components/ui/carousel/cylinder-carousel/CylinderCarousel.astro`,
  `./CarouselCard.astro`.
- [`src/components/sections/offers-carousel/OffersCarouselView.test.ts`](../../src/components/sections/offers-carousel/OffersCarouselView.test.ts)
  — Checks `keeps preview controls independently configurable` and
  `renders the configured carousel labels`.
- [`src/components/sections/order-inquiry/OrderInquirySection.astro`](../../src/components/sections/order-inquiry/OrderInquirySection.astro)
  — Renders Order Inquiry Section using `@/components/ui/Section.astro`,
  `@/components/forms/order-inquiry/OrderInquiryForm.astro`,
  `@/components/forms/order-layout/OrderLayout.astro`.
- [`src/components/sections/order-inquiry/OrderInquirySection.test.ts`](../../src/components/sections/order-inquiry/OrderInquirySection.test.ts)
  — Checks `composes the inquiry section around its protected form`.
- [`src/components/sections/ordering-process/OrderingProcessSection.astro`](../../src/components/sections/ordering-process/OrderingProcessSection.astro)
  — Renders Ordering Process Section using `@/components/ui/Section.astro`,
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `./OrderingStepCard.astro`.
- [`src/components/sections/ordering-process/OrderingProcessSection.test.ts`](../../src/components/sections/ordering-process/OrderingProcessSection.test.ts)
  — Checks `renders the sequence, responsibilities and inquiry action`.
- [`src/components/sections/ordering-process/OrderingResponsibilities.astro`](../../src/components/sections/ordering-process/OrderingResponsibilities.astro)
  — Renders Ordering Responsibilities from component props.
- [`src/components/sections/ordering-process/OrderingResponsibilities.test.ts`](../../src/components/sections/ordering-process/OrderingResponsibilities.test.ts)
  — Checks `renders the customer and agency responsibilities in order`.
- [`src/components/sections/ordering-process/OrderingStepCard.astro`](../../src/components/sections/ordering-process/OrderingStepCard.astro)
  — Renders Ordering Step Card using `@/components/ui/Card.astro`,
  `./OrderingResponsibilities.astro`.
- [`src/components/sections/ordering-process/OrderingStepCard.test.ts`](../../src/components/sections/ordering-process/OrderingStepCard.test.ts)
  — Checks `renders a numbered list item with its configured heading`.
- [`src/components/sections/pricing/PricingExample.astro`](../../src/components/sections/pricing/PricingExample.astro)
  — Renders Pricing Example using `@/components/ui/Card.astro`,
  `@/components/ui/Button.astro`, `@/components/ui/Link.astro`,
  `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/sections/pricing/PricingExample.test.ts`](../../src/components/sections/pricing/PricingExample.test.ts)
  — Checks `renders specs, work lists, demo context and inquiry` and
  `omits an absent reference date for current estimates`.
- [`src/components/sections/pricing/PricingExamplesSection.astro`](../../src/components/sections/pricing/PricingExamplesSection.astro)
  — Renders Pricing Examples Section using
  `@/components/sections/pricing/PricingGuidance.astro`,
  `@/components/sections/pricing/PricingExample.astro`,
  `@/components/ui/Section.astro`,
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`.
- [`src/components/sections/pricing/PricingExamplesSection.test.ts`](../../src/components/sections/pricing/PricingExamplesSection.test.ts)
  — Checks `renders visible pricing examples and shared guidance` and
  `omits the section when no pricing examples are visible`.
- [`src/components/sections/pricing/PricingGuidance.astro`](../../src/components/sections/pricing/PricingGuidance.astro)
  — Renders Pricing Guidance using `@/components/ui/Button.astro`.
- [`src/components/sections/pricing/PricingGuidance.test.ts`](../../src/components/sections/pricing/PricingGuidance.test.ts)
  — Checks `links the estimate guidance to the inquiry form`.
- [`src/components/sections/pricing/PricingQuote.astro`](../../src/components/sections/pricing/PricingQuote.astro)
  — Renders Pricing Quote from component props.
- [`src/components/sections/pricing/PricingQuote.test.ts`](../../src/components/sections/pricing/PricingQuote.test.ts)
  — Tests `@/components/sections/pricing/PricingQuote.astro`,
  `@/types/catalog/pricing`.
- [`src/components/sections/production-and-guarantees/GuidanceCard.astro`](../../src/components/sections/production-and-guarantees/GuidanceCard.astro)
  — Renders Guidance Card using `@/components/ui/Card.astro`.
- [`src/components/sections/production-and-guarantees/GuidanceCard.test.ts`](../../src/components/sections/production-and-guarantees/GuidanceCard.test.ts)
  — Checks `renders a guarantee card with a decorative icon` and
  `shows an outlined number for cards beyond the supplied SVGs`.
- [`src/components/sections/production-and-guarantees/MaintenanceDetails.astro`](../../src/components/sections/production-and-guarantees/MaintenanceDetails.astro)
  — Renders Maintenance Details from component props.
- [`src/components/sections/production-and-guarantees/MaintenanceDetails.test.ts`](../../src/components/sections/production-and-guarantees/MaintenanceDetails.test.ts)
  — Checks `renders scope, customer duties and service route`.
- [`src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.astro`](../../src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.astro)
  — Renders Production And Guarantees Section using
  `@/components/ui/PhotoGrid.astro`, `@/components/ui/Section.astro`,
  `./ProductionGuidance.astro`, `./evidence/ProductionEvidenceGroup.astro`.
- [`src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.test.ts`](../../src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.test.ts)
  — Checks `shows guidance and hides unapproved production evidence`.
- [`src/components/sections/production-and-guarantees/ProductionGuidance.astro`](../../src/components/sections/production-and-guarantees/ProductionGuidance.astro)
  — Renders Production Guidance using
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `./GuidanceCard.astro`.
- [`src/components/sections/production-and-guarantees/ProductionGuidance.test.ts`](../../src/components/sections/production-and-guarantees/ProductionGuidance.test.ts)
  — Checks `renders supplied general guidance and its decorative icon`.
- [`src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.astro`](../../src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.astro)
  — Renders Production Evidence Card using `@/components/ui/Card.astro`.
- [`src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.test.ts`](../../src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.test.ts)
  — Checks `keeps evidence visible with a keyboard focus target`.
- [`src/components/sections/production-and-guarantees/evidence/ProductionEvidenceGroup.astro`](../../src/components/sections/production-and-guarantees/evidence/ProductionEvidenceGroup.astro)
  — Renders Production Evidence Group using `./ProductionEvidenceCard.astro`.
- [`src/components/sections/production-and-guarantees/evidence/ProductionEvidenceGroup.test.ts`](../../src/components/sections/production-and-guarantees/evidence/ProductionEvidenceGroup.test.ts)
  — Checks `labels a group and renders each supplied evidence card`.
- [`src/components/sections/production-and-guarantees/warranty/WarrantyCard.astro`](../../src/components/sections/production-and-guarantees/warranty/WarrantyCard.astro)
  — Renders Warranty Card using `@/components/ui/Card.astro`.
- [`src/components/sections/production-and-guarantees/warranty/WarrantyCard.test.ts`](../../src/components/sections/production-and-guarantees/warranty/WarrantyCard.test.ts)
  — Checks `renders warranty periods, conditions and claim route`.
- [`src/components/sections/production-and-guarantees/warranty/WarrantyTerms.astro`](../../src/components/sections/production-and-guarantees/warranty/WarrantyTerms.astro)
  — Renders Warranty Terms using `./WarrantyCard.astro`.
- [`src/components/sections/production-and-guarantees/warranty/WarrantyTerms.test.ts`](../../src/components/sections/production-and-guarantees/warranty/WarrantyTerms.test.ts)
  — Checks `omits empty warranty groups and renders supplied terms`.
- [`src/components/sections/projects/ProjectsSection.astro`](../../src/components/sections/projects/ProjectsSection.astro)
  — Renders Projects Section using
  `@/components/features/projects/ProjectCard.astro`,
  `@/components/ui/Section.astro`.
- [`src/components/sections/projects/ProjectsSection.test.ts`](../../src/components/sections/projects/ProjectsSection.test.ts)
  — Checks `shows the first three projects with their named detail links` and
  `shows the complete project collection in development`.
- [`src/components/sections/reviews/ReviewsSection.astro`](../../src/components/sections/reviews/ReviewsSection.astro)
  — Renders Reviews Section using `@/components/ui/Section.astro`,
  `@/components/features/reviews/YandexReviews.astro`.
- [`src/components/sections/reviews/ReviewsSection.test.ts`](../../src/components/sections/reviews/ReviewsSection.test.ts)
  — Checks `renders the configured provider and section heading` and
  `uses the configured provider when enabled`.
- [`src/components/sections/services/ServicesSection.astro`](../../src/components/sections/services/ServicesSection.astro)
  — Renders Services Section using
  `@/components/features/services/ServicesCatalog.astro`,
  `@/components/ui/Section.astro`.
- [`src/components/sections/services/ServicesSection.test.ts`](../../src/components/sections/services/ServicesSection.test.ts)
  — Checks `renders selected visible services in card order` and
  `keeps the section anchor when the selected collection is empty`.
