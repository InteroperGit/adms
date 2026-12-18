# `src/components/features/`

[Back to the project file index](project-index.md)

- [`src/components/features/articles/ContentBlocks.astro`](../../src/components/features/articles/ContentBlocks.astro)
  — Renders Content Blocks using `./blocks/CalloutBlock.astro`,
  `./blocks/CatalogCardsBlock.astro`, `./blocks/ChartBlock.astro`,
  `./blocks/DownloadBlock.astro`.
- [`src/components/features/articles/ContentBlocks.test.ts`](../../src/components/features/articles/ContentBlocks.test.ts)
  — Checks `links a table marker to its matching footnote and back` and
  `assigns distinct anchors and field IDs to multiple article forms`.
- [`src/components/features/articles/blocks/CalloutBlock.astro`](../../src/components/features/articles/blocks/CalloutBlock.astro)
  — Renders Callout Block from component props.
- [`src/components/features/articles/blocks/CalloutBlock.test.ts`](../../src/components/features/articles/blocks/CalloutBlock.test.ts)
  — Tests `@/components/features/articles/blocks/CalloutBlock.astro`.
- [`src/components/features/articles/blocks/CatalogCardsBlock.astro`](../../src/components/features/articles/blocks/CatalogCardsBlock.astro)
  — Renders Catalog Cards Block using
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `@/components/features/projects/ProjectCard.astro`,
  `@/components/features/services/ServiceCard.astro`,
  `@/components/sections/pricing/PricingExample.astro`.
- [`src/components/features/articles/blocks/CatalogCardsBlock.test.ts`](../../src/components/features/articles/blocks/CatalogCardsBlock.test.ts)
  — Checks `renders a catalog project using its native destination` and
  `renders service details and an action for linked records`.
- [`src/components/features/articles/blocks/ChartBlock.astro`](../../src/components/features/articles/blocks/ChartBlock.astro)
  — Renders Chart Block using
  `@/components/features/articles/common/ArticleSource.astro`,
  `@/components/ui/DataTable.astro`.
- [`src/components/features/articles/blocks/ChartBlock.test.ts`](../../src/components/features/articles/blocks/ChartBlock.test.ts)
  — Checks `renders chart legend, bars and an accessible data table` and
  `renders an optional source as a native link`.
- [`src/components/features/articles/blocks/CtaCard.astro`](../../src/components/features/articles/blocks/CtaCard.astro)
  — Renders Cta Card using `@/components/ui/Link.astro`,
  `@/components/ui/Button.astro`.
- [`src/components/features/articles/blocks/CtaCard.test.ts`](../../src/components/features/articles/blocks/CtaCard.test.ts)
  — Tests `@/components/features/articles/blocks/CtaCard.astro`.
- [`src/components/features/articles/blocks/DownloadBlock.astro`](../../src/components/features/articles/blocks/DownloadBlock.astro)
  — Renders Download Block using `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/DownloadBlock.test.ts`](../../src/components/features/articles/blocks/DownloadBlock.test.ts)
  — Checks `renders a native download with its title and format`.
- [`src/components/features/articles/blocks/FaqBlock.astro`](../../src/components/features/articles/blocks/FaqBlock.astro)
  — Renders Faq Block using `@/components/features/faq/Faq.astro`.
- [`src/components/features/articles/blocks/FaqBlock.test.ts`](../../src/components/features/articles/blocks/FaqBlock.test.ts)
  — Checks `renders complete answers in order as initially closed disclosures`.
- [`src/components/features/articles/blocks/FootnoteBlock.astro`](../../src/components/features/articles/blocks/FootnoteBlock.astro)
  — Renders Footnote Block using `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/FootnoteBlock.test.ts`](../../src/components/features/articles/blocks/FootnoteBlock.test.ts)
  — Checks `renders reference text and a backlink when a target exists` and
  `omits optional reference and backlink fields when absent`.
- [`src/components/features/articles/blocks/HeadingBlock.astro`](../../src/components/features/articles/blocks/HeadingBlock.astro)
  — Renders Heading Block from component props.
- [`src/components/features/articles/blocks/HeadingBlock.test.ts`](../../src/components/features/articles/blocks/HeadingBlock.test.ts)
  — Checks `renders the requested heading level and id` and
  `uses a prepared target when the renderer supplies one`.
- [`src/components/features/articles/blocks/ImageBlock.astro`](../../src/components/features/articles/blocks/ImageBlock.astro)
  — Renders Image Block using `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/features/articles/blocks/ImageBlock.test.ts`](../../src/components/features/articles/blocks/ImageBlock.test.ts)
  — Checks `renders image alt text, caption and service crop state` and
  `omits an absent caption while preserving lazy media defaults`.
- [`src/components/features/articles/blocks/ImageGalleryBlock.astro`](../../src/components/features/articles/blocks/ImageGalleryBlock.astro)
  — Renders Image Gallery Block using
  `@/components/ui/media/ImageGallery.astro`.
- [`src/components/features/articles/blocks/ImageGalleryBlock.test.ts`](../../src/components/features/articles/blocks/ImageGalleryBlock.test.ts)
  — Checks `renders the gallery surface and its image links` and
  `keeps every tile as a native link in a nine-image gallery`.
- [`src/components/features/articles/blocks/ListBlock.astro`](../../src/components/features/articles/blocks/ListBlock.astro)
  — Renders List Block using `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/ListBlock.test.ts`](../../src/components/features/articles/blocks/ListBlock.test.ts)
  — Checks `renders ordered items with native list semantics` and
  `renders unordered items as escaped native list content`.
- [`src/components/features/articles/blocks/OrderFormBlock.astro`](../../src/components/features/articles/blocks/OrderFormBlock.astro)
  — Renders Order Form Block using
  `@/components/forms/led-letters/LedLettersForm.astro`,
  `@/components/forms/order-inquiry/OrderInquiryForm.astro`,
  `@/components/forms/order-layout/OrderLayout.astro`.
- [`src/components/features/articles/blocks/OrderFormBlock.test.ts`](../../src/components/features/articles/blocks/OrderFormBlock.test.ts)
  — Checks `renders the general inquiry form for an unregistered form` and
  `renders the registered form for a published project`.
- [`src/components/features/articles/blocks/QuoteBlock.astro`](../../src/components/features/articles/blocks/QuoteBlock.astro)
  — Renders Quote Block from component props.
- [`src/components/features/articles/blocks/QuoteBlock.test.ts`](../../src/components/features/articles/blocks/QuoteBlock.test.ts)
  — Checks `renders quotation attribution when supplied`.
- [`src/components/features/articles/blocks/TableBlock.astro`](../../src/components/features/articles/blocks/TableBlock.astro)
  — Renders Table Block using
  `@/components/features/articles/common/ArticleSource.astro`,
  `@/components/ui/DataTable.astro`.
- [`src/components/features/articles/blocks/TableBlock.test.ts`](../../src/components/features/articles/blocks/TableBlock.test.ts)
  — Checks `renders captioned columns and row values` and
  `renders an optional source link beside table data`.
- [`src/components/features/articles/blocks/TableOfContentsBlock.astro`](../../src/components/features/articles/blocks/TableOfContentsBlock.astro)
  — Renders Table Of Contents Block using `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/TableOfContentsBlock.test.ts`](../../src/components/features/articles/blocks/TableOfContentsBlock.test.ts)
  — Checks `renders an h2 title, nested links, and keyboard targets` and
  `uses a custom title and omits empty navigation`.
- [`src/components/features/articles/blocks/VideoBlock.astro`](../../src/components/features/articles/blocks/VideoBlock.astro)
  — Renders Video Block using `@/components/ui/Disclosure.astro`,
  `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/VideoBlock.test.ts`](../../src/components/features/articles/blocks/VideoBlock.test.ts)
  — Checks `renders native video metadata and an optional transcript` and
  `selects webm MIME metadata, poster and native fallback links`.
- [`src/components/features/articles/blocks/paragraph/ParagraphBlock.astro`](../../src/components/features/articles/blocks/paragraph/ParagraphBlock.astro)
  — Renders Paragraph Block using `@/components/ui/Link.astro`.
- [`src/components/features/articles/blocks/paragraph/ParagraphBlock.test.ts`](../../src/components/features/articles/blocks/paragraph/ParagraphBlock.test.ts)
  — Checks `renders paragraphs and safe authored links` and
  `escapes unsafe URL text and preserves paragraph boundaries`.
- [`src/components/features/articles/blocks/paragraph/paragraphLinks.test.ts`](../../src/components/features/articles/blocks/paragraph/paragraphLinks.test.ts)
  — Checks `preserves offsets around rejected URLs and valid links`.
- [`src/components/features/articles/blocks/paragraph/paragraphLinks.ts`](../../src/components/features/articles/blocks/paragraph/paragraphLinks.ts)
  — Exposes `ParagraphSegment`, `paragraphLinks`.
- [`src/components/features/articles/common/ArticleSource.astro`](../../src/components/features/articles/common/ArticleSource.astro)
  — Renders Article Source using `@/components/ui/Link.astro`.
- [`src/components/features/articles/common/ArticleSource.test.ts`](../../src/components/features/articles/common/ArticleSource.test.ts)
  — Checks `renders a labeled source link with a native destination`.
- [`src/components/features/catalog/Catalog.astro`](../../src/components/features/catalog/Catalog.astro)
  — Renders Catalog using `./CatalogControls.astro`, `./CatalogCount.astro`,
  `./CatalogEmpty.astro`, `./CatalogGrid.astro`.
- [`src/components/features/catalog/Catalog.test.ts`](../../src/components/features/catalog/Catalog.test.ts)
  — Checks `composes catalog blocks around a caller card`.
- [`src/components/features/catalog/CatalogCard.astro`](../../src/components/features/catalog/CatalogCard.astro)
  — Renders Catalog Card using `@/components/ui/media/ResponsiveImage.astro`,
  `@/components/ui/Card.astro`, `@/components/ui/Link.astro`.
- [`src/components/features/catalog/CatalogCard.test.ts`](../../src/components/features/catalog/CatalogCard.test.ts)
  — Checks `renders accessible text-only content` and
  `renders optional image, category colors and metadata`.
- [`src/components/features/catalog/CatalogControls.astro`](../../src/components/features/catalog/CatalogControls.astro)
  — Renders Catalog Controls from component props.
- [`src/components/features/catalog/CatalogControls.test.ts`](../../src/components/features/catalog/CatalogControls.test.ts)
  — Checks `renders caller labels and category options`.
- [`src/components/features/catalog/CatalogCount.astro`](../../src/components/features/catalog/CatalogCount.astro)
  — Renders Catalog Count from component props.
- [`src/components/features/catalog/CatalogCount.test.ts`](../../src/components/features/catalog/CatalogCount.test.ts)
  — Checks `renders the count in a polite live status`.
- [`src/components/features/catalog/CatalogEmpty.astro`](../../src/components/features/catalog/CatalogEmpty.astro)
  — Renders Catalog Empty from component props.
- [`src/components/features/catalog/CatalogEmpty.test.ts`](../../src/components/features/catalog/CatalogEmpty.test.ts)
  — Checks `renders the empty catalog with a named section` and
  `hides search feedback until enhancement and exposes reset`.
- [`src/components/features/catalog/CatalogGrid.astro`](../../src/components/features/catalog/CatalogGrid.astro)
  — Renders Catalog Grid from component props.
- [`src/components/features/catalog/CatalogGrid.test.ts`](../../src/components/features/catalog/CatalogGrid.test.ts)
  — Checks `renders the provided card and catalog metadata` and
  `hides items outside the server-rendered page`.
- [`src/components/features/catalog/catalogRuntime.test.ts`](../../src/components/features/catalog/catalogRuntime.test.ts)
  — Checks `catalog matching` and
  `normalizes Russian letters, case, and whitespace`.
- [`src/components/features/catalog/catalogRuntime.ts`](../../src/components/features/catalog/catalogRuntime.ts)
  — Exposes `normalizeSearch`, `matchesSearch`, `CatalogRecord`,
  `filterCatalog`.
- [`src/components/features/contacts/ContactInfo.astro`](../../src/components/features/contacts/ContactInfo.astro)
  — Renders Contact Info using `@/components/ui/Link.astro`.
- [`src/components/features/contacts/ContactInfo.test.ts`](../../src/components/features/contacts/ContactInfo.test.ts)
  — Checks `renders native destinations, details and decorative icons` and
  `omits weekend-only copy and supports hours without weekend`.
- [`src/components/features/cookies/CookieBanner.astro`](../../src/components/features/cookies/CookieBanner.astro)
  — Renders Cookie Banner using `@/components/ui/Link.astro`.
- [`src/components/features/cookies/CookieBanner.test.ts`](../../src/components/features/cookies/CookieBanner.test.ts)
  — Checks `renders policy links and choices without a focus trap` and
  `shows a fresh banner and reserves its measured height`.
- [`src/components/features/faq/Faq.astro`](../../src/components/features/faq/Faq.astro)
  — Renders Faq using `@/components/ui/Disclosure.astro`.
- [`src/components/features/faq/Faq.test.ts`](../../src/components/features/faq/Faq.test.ts)
  — Checks `renders only the supplied questions and answers`.
- [`src/components/features/projects/ProjectArticleActions.astro`](../../src/components/features/projects/ProjectArticleActions.astro)
  — Renders Project Article Actions using `@/components/ui/Link.astro`.
- [`src/components/features/projects/ProjectArticleActions.test.ts`](../../src/components/features/projects/ProjectArticleActions.test.ts)
  — Checks `renders the catalog fallback and supplied contact label`.
- [`src/components/features/projects/ProjectCard.astro`](../../src/components/features/projects/ProjectCard.astro)
  — Renders Project Card using
  `@/components/features/catalog/CatalogCard.astro`.
- [`src/components/features/projects/ProjectCard.test.ts`](../../src/components/features/projects/ProjectCard.test.ts)
  — Checks `renders text-only copy, category and named detail action` and
  `selects a visible image after drafts and empty galleries`.
- [`src/components/features/projects/ProjectCatalogPage.astro`](../../src/components/features/projects/ProjectCatalogPage.astro)
  — Renders Project Catalog Page using `@/layouts/Layout.astro`,
  `@/components/ui/Breadcrumbs.astro`,
  `@/components/features/catalog/Catalog.astro`,
  `@/components/features/projects/ProjectCard.astro`.
- [`src/components/features/projects/ProjectCatalogPage.test.ts`](../../src/components/features/projects/ProjectCatalogPage.test.ts)
  — Checks `adds a suffix only to numbered catalog titles` and
  `uses the configured home breadcrumb`.
- [`src/components/features/projects/ProjectDetailHeader.astro`](../../src/components/features/projects/ProjectDetailHeader.astro)
  — Renders Project Detail Header with data from `@/content/settings/site`.
- [`src/components/features/projects/ProjectDetailHeader.test.ts`](../../src/components/features/projects/ProjectDetailHeader.test.ts)
  — Checks `renders the supplied title, client, and valid date metadata` and
  `renders an anonymized client label`.
- [`src/components/features/projects/projectCatalogRuntime.test.ts`](../../src/components/features/projects/projectCatalogRuntime.test.ts)
  — Checks `project catalog return state` and
  `stores the filtered route when navigation is prevented`.
- [`src/components/features/projects/projectCatalogRuntime.ts`](../../src/components/features/projects/projectCatalogRuntime.ts)
  — Implements `rememberCatalogReturn`.
- [`src/components/features/reviews/ReviewCard.astro`](../../src/components/features/reviews/ReviewCard.astro)
  — Renders Review Card using `@/components/ui/Card.astro`.
- [`src/components/features/reviews/ReviewCard.test.ts`](../../src/components/features/reviews/ReviewCard.test.ts)
  — Checks `renders an attributed quote and sized portrait` and
  `escapes supplied quotation and attribution as text`.
- [`src/components/features/reviews/YandexReviews.astro`](../../src/components/features/reviews/YandexReviews.astro)
  — Renders Yandex Reviews using `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/features/reviews/YandexReviews.test.ts`](../../src/components/features/reviews/YandexReviews.test.ts)
  — Checks `embeds the live reviews widget` and
  `provides theme sources on one placeholder image`.
- [`src/components/features/services/ServiceArticle.astro`](../../src/components/features/services/ServiceArticle.astro)
  — Renders Service Article using `@/layouts/Layout.astro`,
  `@/components/ui/Breadcrumbs.astro`,
  `@/components/features/articles/ContentBlocks.astro`.
- [`src/components/features/services/ServiceArticle.test.ts`](../../src/components/features/services/ServiceArticle.test.ts)
  — Checks `renders service breadcrumbs, title, disclosure, and article blocks`
  and `fails the render for an unknown service identifier`.
- [`src/components/features/services/ServiceCard.astro`](../../src/components/features/services/ServiceCard.astro)
  — Renders Service Card using `@/components/ui/Card.astro`.
- [`src/components/features/services/ServiceCard.test.ts`](../../src/components/features/services/ServiceCard.test.ts)
  — Checks `omits optional artwork and actions` and
  `renders a distinct action name`.
- [`src/components/features/services/ServicesCatalog.astro`](../../src/components/features/services/ServicesCatalog.astro)
  — Renders Services Catalog using
  `@/components/features/services/ServiceCard.astro`.
- [`src/components/features/services/ServicesCatalog.test.ts`](../../src/components/features/services/ServicesCatalog.test.ts)
  — Checks `preserves page order and gives each article one named link` and
  `uses the card settings supplied by the page`.
