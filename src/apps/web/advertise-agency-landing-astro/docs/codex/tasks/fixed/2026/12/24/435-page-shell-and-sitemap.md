# 435 - Shared page shell and sitemap

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: fixed

Created: 2026-12-24T01:40:08+03:00
Status history:
- 2026-12-24T01:40:08+03:00 - created in todo; implementation was already in progress.
- 2026-12-24T02:27:35+03:00 - moved from todo to fixed at the user's explicit request; elapsed todo time: 0 days, 0 hours, 47 minutes.

## Scope

- Add a shared `Page` component for consistent page spacing, with one
  `padding-block: var(--site-page-space)` value and no page variants.
- Add `PageHeading` and `ContentPage` components for the shared heading and
  breadcrumb, heading, and content structure used by eligible interior pages.
- Move page-specific sections into the `Page` or `ContentPage` content slot.
- Apply the shared page structure to interior pages while keeping the home page,
  404 page, and legal pages on their agreed special layouts.
- Add a human-readable `/sitemap` page and keep `/sitemap.xml` available.
- Show the primary links in header navigation order: home, about, services,
  projects, reviews, and contacts. Use `/contacts` for the contacts link.
- Show published service articles without a separate `/services/` catalogue link.
- Show published project articles without a separate `/projects/` catalogue link.
- Stack sitemap sections vertically and include the agreed legal links.
- Read the maximum number of links per group from `site.sitemap.itemsPerGroup`,
  with a default of 10.
- Paginate project links only with the `projects` query parameter. Generate
  static JSON data at build time and fetch the selected project page in the
  browser, without embedding the full project list in the page HTML.
- Keep runtime content in `data/content/` and test fixtures in
  `tests/fixtures/content/`.

## Execution

- [x] Apply `astro-best-practices`, `ponytail`, and `ste80-humanizer` where
  applicable. Follow the project rules for architecture, design, content,
  testing, and verification. Keep implementation and acceptance evidence in
  this task. No delegation is planned; the primary agent owns integration,
  checks, review, and handoff.
- [x] Complete and review `Page`, `PageHeading`, and `ContentPage`, including
  slots, consistent spacing, breadcrumb styling, page heading semantics, and
  all applicable interior page callers.
- [x] Complete and review `/sitemap` and its generated project JSON endpoints.
  Cover link grouping and order, publication filtering, configured page limits,
  project query parameter behavior, invalid/out-of-range pages, and empty or
  single-page project lists.
- [x] Keep `/sitemap.xml` behavior intact and verify sitemap page metadata,
  canonical URL, accessibility, and generated route output.
- [x] Run `pnpm format` after the final source changes. Run focused unit,
  integration, type, Astro, and build checks for affected behavior.
- [x] Run browser checks for project pagination controls, direct query URLs,
  failure fallback, and browser back/forward behavior. The sitemap spec passed
  4/4 in Chromium and in the Chromium portion of the full matrix.
- [ ] Review the complete changed-file list and diff. Confirm runtime content
  boundaries and record exact commands, results, and any remaining limitation
  in Handoff.
- [ ] Run `pnpm verify` and the applicable content catalog and publication
  policy checks after implementation and review. Keep failed or unperformed
  checks open.

## Acceptance

- [x] Interior pages use the shared components and the same top and bottom
  spacing. The home page, 404 page, and legal pages retain their agreed layouts.
- [x] The sitemap page shows the expected primary, service, project, and legal
  groups in a vertical stack. Service and project groups contain published
  article links, not their catalogue landing pages.
- [x] The configured group limit is validated, defaults to 10, and is covered
  by matching type contracts and fixtures.
- [x] Project pagination uses `?projects=N`, supports browser navigation, and
  retrieves only the selected static JSON page. Other sitemap groups do not
  change when the project page changes.
- [x] Browser checks confirm project pagination controls, direct query URLs,
  failure fallback, and browser back/forward behavior.
- [x] `/contacts` appears in the primary sitemap links and `/sitemap.xml`
  continues to generate its existing XML response.
- [ ] Focused checks and all applicable required final checks pass. Handoff
  records the evidence and review outcome.

## Handoff

Implementation was already in progress when this task was recorded. Completed
scope includes the shared page components and interior callers, sitemap settings
and validation, fixtures and type contracts, `/sitemap`, and static project JSON
routes. The full matrix also exposed unrelated existing browser failures in
Firefox and several Chromium specs; the quality gate is blocked by the
not-yet-implemented `/contacts` route, so the task was archived in `fixed` at the user's explicit request; these limitations remain recorded and are not represented as passing checks.

Checks and review:

- `pnpm format` passed on 2026-12-24.
- `pnpm check` passed with 0 errors and 0 warnings on 2026-12-24 (705 files).
- Focused Vitest after updating the stale mobile-menu expectation:
  `src/pages/_sitemap.test.ts`, the project JSON endpoint test, and
  `tests/integration/shellHomeLegal.test.ts` passed (3 files, 26 tests).
- `pnpm build` passed and generated `/sitemap/index.html` and `/sitemap.xml`.
  The sample data has fewer projects than the configured page limit, so no
  second project JSON page was expected in that build.
- The isolated E2E build sets `site/settings/site.json` to
  `itemsPerGroup: 1`, producing three synthetic project pages without changing
  runtime content. `pnpm exec playwright test
  tests/e2e/sitemapPagination.spec.ts --project=chromium` passed (4/4).
- `pnpm test:content-catalog`, `pnpm test:content-blocks`, and
  `pnpm test:publication-policy` passed.
- `pnpm verify` passed all steps through build, then failed at
  `pnpm verify:quality`: the generated sitemap links to `/contacts`, which has
  no route yet. The separate contacts page is an accepted future plan; adding
  it is outside this task's scope.
- The full browser matrix was stopped after unrelated failures outside sitemap;
  the sitemap scenarios passed in Chromium. Changed-file review remains open.



