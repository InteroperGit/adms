# Codex Task Handoff

Updated: 2026-11-23

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

Tasks 251c and 251d are complete and committed separately.

Task 174 awaits requested full verification; UI task 171 is archived and
deferred to task 173. Task 252 was archived at user request; Context7 for Astro
7.4.12 and the fixture baseline remain incomplete.

## Recent completed work

- [258 - Responsive image skeleton](
  ../docs/codex/tasks/fixed/20261123/258-responsive-image-skeleton.md):
  delayed lazy-image placeholder, eager/error fallback and reduced-motion
  browser checks passed.
- [257 - Prepare test speed rules](../docs/codex/tasks/fixed/20261123/257-prepare-test-speed-rules.md):
  focused checks, browser failure diagnosis and Vitest timing guidance documented.
- [251c - Move runtime content under data](../docs/codex/tasks/fixed/20261123/251c-move-content-under-data.md):
  runtime JSON/MDX roots moved under `data/`; CI/E2E fixtures, content checks,
  39-page production build and Chromium catalog smoke passed.
- [251d - Sync local media](../docs/codex/tasks/fixed/20261123/251d-sync-local-media.md):
  local raster sources staged under generated Astro assets; media pipeline,
  content, build and browser assertions recorded in the task handoff.
- [253 - Responsive images in home sections][task253]: implementation and all
  verification accepted; full E2E passed 426/426 across three browsers.
- [251b — Единые пути к данным сайта и статьям](../docs/codex/tasks/fixed/20261123/251b-centralize-content-paths.md):
  shared content paths, `@site-data/*`, independent roots, CI/E2E fixtures;
  focused checks, full Vitest and alternate-root build passed.
- [251a - Stage provisioned images under src/assets](../docs/codex/tasks/fixed/20261123/251a-stage-images-under-src-assets.md):
  staging, Git exclusion, dev image endpoint and production build passed.
- [250 - Responsive-изображения OffersCarousel](../docs/codex/tasks/fixed/20261123/250-optimize-offers-responsive-images.md):
  responsive art directions, configured output catalog, mobile layout and
  pointer/touch states passed focused checks and 12 Chromium scenarios.

## Task index

- [253 - Responsive images in home sections][task253]: fixed; full E2E passed
  426/426 across Chromium, Firefox and WebKit.
- [252 - Общие правила вывода адаптивных изображений][task252]:
  moved to fixed at user request; Context7 check remains incomplete.
  No production or post-change comparison.
- [250 - Responsive-изображения OffersCarousel](../docs/codex/tasks/fixed/20261123/250-optimize-offers-responsive-images.md):
  complete; production image selection and 12 Chromium carousel scenarios passed.
- [249 - Баннеры OffersCarousel](../docs/codex/tasks/fixed/20261122/249-update-offers-carousel-artwork.md):
  complete; offer artwork, mobile behavior and focused verification passed.
- [245 - Shared card interaction styles][task245]: complete; see handoff for
  checks and the user-directed exclusion of offer carousel components.
- [244 - Ignore public and rewrite Git history](../docs/codex/tasks/fixed/20261122/244-ignore-public-and-rewrite-history.md):
  archived at the user's request; implementation remains incomplete and no
  tests or verification were run.
- [240 - Pricing examples carousel](../docs/codex/tasks/fixed/20261122/240-use-card-carousel-for-pricing-examples.md):
  complete; acceptance and focused checks passed across all three browsers.
- [242 - Explicit items for carousels](../docs/codex/tasks/fixed/20261121/242-pass-items-and-factories-to-carousels.md):
  implementation accepted; 57 focused tests and 36 browser scenarios passed;
  local commit awaits explicit Git metadata authorization after auto-review denial.
- [239 - Ordering process carousel](../docs/codex/tasks/fixed/20261121/239-use-card-carousel-for-ordering-process.md):
  complete; mouse and touch drag vectors match pointer movement 1:1 in Chromium.
- [238 — CardCarousel][task238]: implemented; focused checks passed.

[task252]:
  ../docs/codex/tasks/fixed/20261122/252-shared-responsive-image-pipeline.md
[task253]:
  ../docs/codex/tasks/fixed/20261123/253-responsive-home-section-images.md

- [237 — Общие компоненты каруселей](../docs/codex/tasks/fixed/20261120/237-share-carousel-controls.md):
  принята и архивирована; целевые проверки прошли.

- [213 — Mobile bottom navigation](../docs/codex/tasks/fixed/20261120/213-mobile-bottom-navigation.md)
  and [232 — Group components by feature](../docs/codex/tasks/fixed/20261120/232-group-components-by-feature.md)
  were archived on request. Their handoffs record incomplete verification.

- [236 — Общий каталог и пагинация][task236] завершена и перенесена в `fixed`;
  полный verification прошёл.
- Active tasks: `docs/codex/tasks/todo/`
- Deferred tasks: `docs/codex/tasks/backlog/`
- Completed tasks: `docs/codex/tasks/fixed/yyyyMMdd/`
- Project rules: `AGENTS.md` and `docs/codex/rules/workflow.md`
