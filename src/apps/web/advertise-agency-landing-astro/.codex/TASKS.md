# Codex Task Handoff

Updated: 2026-11-24

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

Task 174 awaits requested full verification; UI task 171 is archived and
deferred to task 173. Task 252 was archived at user request; Context7 for Astro
7.4.12 and the fixture baseline remain incomplete.

## Deferred tasks

- [262 - Localize project article images](../docs/codex/tasks/fixed/2026/11/24/262-localize-project-images.md): 61 project images localized; build and content checks passed.
- [263 - Localize service article images](../docs/codex/tasks/backlog/263-localize-service-images.md): copy service-owned media and use it in articles and home cards.
- [260 - Fix ResponsiveImage loading and error states](../docs/codex/tasks/backlog/260-fix-responsive-image-loading-state.md): loading, error, SVG and live-region corrections.
- [261 - Match ResponsiveImage sizes to layout slots](../docs/codex/tasks/fixed/2026/11/24/261-review-responsive-image-sizes.md): fixed; plain images omit `sizes`, width boundaries are covered.

## Recent completed work

- [251 - Responsive images](../docs/codex/tasks/fixed/2026/11/24/251-responsive-images-master.md):
  archived at user request; slot audit and full E2E failures remain open.
- [256 - Responsive shell and external images](../docs/codex/tasks/fixed/2026/11/24/256-responsive-shell-and-external-images.md):
  task-scoped checks and gates passed. Full E2E had three unrelated header
  scroll failures; details are in the task handoff.
- [254 - Responsive service and project images][task254]:
  slot sizes and shared resolution passed targeted checks; one unrelated
  Firefox inquiry check failed in the broader E2E run.
- [259 - Nest fixed tasks by date](../docs/codex/tasks/fixed/2026/11/23/259-nest-fixed-tasks-by-date.md)
  Migrated 292 archived tasks and updated Markdown links.

- [258 - Responsive image skeleton](../docs/codex/tasks/fixed/2026/11/23/258-responsive-image-skeleton.md):
  delayed lazy-image placeholder, eager/error fallback and reduced-motion
  browser checks passed.
- [257 - Prepare test speed rules](../docs/codex/tasks/fixed/2026/11/23/257-prepare-test-speed-rules.md):
  focused checks, browser failure diagnosis and Vitest timing guidance
  documented.
- [253 - Responsive images in home sections][task253]: implementation and all
  verification accepted; full E2E passed 426/426 across three browsers.
- [250 - Responsive-изображения OffersCarousel](../docs/codex/tasks/fixed/2026/11/23/250-optimize-offers-responsive-images.md):
  responsive art directions, configured output catalog, mobile layout and
  pointer/touch states passed focused checks and 12 Chromium scenarios.

## Task index

- [252 - Общие правила вывода адаптивных изображений][task252]: moved to fixed
  at user request; Context7 check remains incomplete. No production or
  post-change comparison.
- [249 - Баннеры OffersCarousel](../docs/codex/tasks/fixed/2026/11/22/249-update-offers-carousel-artwork.md):
  complete; offer artwork, mobile behavior and focused verification passed.
- [245 - Shared card interaction styles][task245]: complete; see handoff for
  checks and the user-directed exclusion of offer carousel components.
- [244 - Ignore public and rewrite Git history](../docs/codex/tasks/fixed/2026/11/22/244-ignore-public-and-rewrite-history.md):
  archived at the user's request; implementation remains incomplete and no tests
  or verification were run.
- [240 - Pricing examples carousel](../docs/codex/tasks/fixed/2026/11/22/240-use-card-carousel-for-pricing-examples.md):
  complete; acceptance and focused checks passed across all three browsers.
- [242 - Explicit items for carousels](../docs/codex/tasks/fixed/2026/11/21/242-pass-items-and-factories-to-carousels.md):
  implementation accepted; 57 focused tests and 36 browser scenarios passed;
  local commit awaits explicit Git metadata authorization after auto-review
  denial.
- [239 - Ordering process carousel](../docs/codex/tasks/fixed/2026/11/21/239-use-card-carousel-for-ordering-process.md):
  complete; mouse and touch drag vectors match pointer movement 1:1 in Chromium.
- [238 — CardCarousel][task238]: implemented; focused checks passed.

[task236]: ../docs/codex/tasks/fixed/2026/11/20/236-extract-shared-catalog.md
[task238]: ../docs/codex/tasks/fixed/2026/11/21/238-create-card-carousel.md
[task245]:
  ../docs/codex/tasks/fixed/2026/11/22/245-share-card-interaction-styles.md
[task252]:
  ../docs/codex/tasks/fixed/2026/11/22/252-shared-responsive-image-pipeline.md
[task253]:
  ../docs/codex/tasks/fixed/2026/11/23/253-responsive-home-section-images.md
[task254]:
  ../docs/codex/tasks/fixed/2026/11/24/254-responsive-catalog-images.md

- [237 — Общие компоненты каруселей](../docs/codex/tasks/fixed/2026/11/20/237-share-carousel-controls.md):
  принята и архивирована; целевые проверки прошли.

- [213 — Mobile bottom navigation](../docs/codex/tasks/fixed/2026/11/20/213-mobile-bottom-navigation.md)
  and
  [232 — Group components by feature](../docs/codex/tasks/fixed/2026/11/20/232-group-components-by-feature.md)
  were archived on request. Their handoffs record incomplete verification.

- [236 — Общий каталог и пагинация][task236] завершена и перенесена в `fixed`;
  полный verification прошёл.
- [Active tasks](../docs/codex/tasks/todo/)
- [Deferred tasks](../docs/codex/tasks/backlog/)
- [Completed tasks](../docs/codex/tasks/fixed/) use `YYYY/MM/DD/`.
- [Project rules](../AGENTS.md) and [workflow](../docs/codex/rules/workflow.md)
