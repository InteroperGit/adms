# `src/pages/`

[Back to the project file index](project-index.md)

- [`src/pages/404.astro`](../../src/pages/404.astro) — Renders the `/404` route
  with `@/components/ui/Button.astro`, `@/components/ui/Link.astro`,
  `@/layouts/Layout.astro`.
- [`src/pages/_robots.txt.test.ts`](../../src/pages/_robots.txt.test.ts) —
  Checks `disallows crawling when no site origin is configured`.
- [`src/pages/_sitemap.xml.test.ts`](../../src/pages/_sitemap.xml.test.ts) —
  Checks `returns a valid empty sitemap when no site is configured` and
  `resolves approved paths against the configured base origin`.
- [`src/pages/index.astro`](../../src/pages/index.astro) — Renders the `/` route
  with `@/layouts/Layout.astro`.
- [`src/pages/privacy-policy.astro`](../../src/pages/privacy-policy.astro) —
  Renders the `/privacy-policy` route with `@/layouts/LegalLayout.astro`.
- [`src/pages/projects/[id].astro`](../../src/pages/projects/%5Bid%5D.astro) —
  Renders the `/projects/[id]` route with `@/layouts/Layout.astro`,
  `@/components/ui/Breadcrumbs.astro`,
  `@/components/features/projects/ProjectDetailHeader.astro`,
  `@/components/features/articles/ContentBlocks.astro`.
- [`src/pages/projects/index.astro`](../../src/pages/projects/index.astro) —
  Renders the `/projects/` route.
- [`src/pages/projects/page/[page].astro`](../../src/pages/projects/page/%5Bpage%5D.astro)
  — Renders the `/projects/page/[page]` route with
  `@/components/features/projects/ProjectCatalogPage.astro`.
- [`src/pages/robots.txt.ts`](../../src/pages/robots.txt.ts) — Exposes `GET`.
- [`src/pages/services/[id].astro`](../../src/pages/services/%5Bid%5D.astro) —
  Renders the `/services/[id]` route with
  `@/components/features/services/ServiceArticle.astro`.
- [`src/pages/services/index.astro`](../../src/pages/services/index.astro) —
  Renders the `/services/` route with `@/layouts/Layout.astro`,
  `@/components/ui/Breadcrumbs.astro`, `@/components/ui/Section.astro`,
  `@/components/features/services/ServicesCatalog.astro`.
- [`src/pages/sitemap.xml.ts`](../../src/pages/sitemap.xml.ts) — Exposes `GET`.
- [`src/pages/terms-of-use.astro`](../../src/pages/terms-of-use.astro) — Renders
  the `/terms-of-use` route with `@/layouts/LegalLayout.astro`.
