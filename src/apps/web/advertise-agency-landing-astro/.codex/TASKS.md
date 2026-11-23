# Codex Task Handoff

Updated: 2026-11-23

`.codex/TASKS.md` is a compact handoff, not a historical task journal. Detailed
scope and verification belong to the linked task files.

## Active tasks

Tasks 251c and 251d are complete and committed separately.

Task 174 is implemented; verification follow-up is pending the user's explicit
request to run the full checks.
UI task 171 is archived; delivery is deferred to task 173.
Task 252 moved to fixed at user request; implementation review and fixture
baseline are recorded. Context7 for exact Astro 7.4.12 remains incomplete, so
this archival move does not claim full acceptance.

## Recent completed work

- [251c - Move runtime content under data](../docs/codex/tasks/fixed/20261123/251c-move-content-under-data.md):
  runtime JSON/MDX roots moved under `data/`; CI/E2E fixtures, content checks,
  39-page production build and Chromium catalog smoke passed.
- [251d - Sync local media](../docs/codex/tasks/fixed/20261123/251d-sync-local-media.md):
  local raster sources staged under generated Astro assets; media pipeline,
  content, build and browser assertions recorded in the task handoff.

- [251b — Единые пути к данным сайта и статьям](../docs/codex/tasks/fixed/20261123/251b-centralize-content-paths.md):
  shared content paths, `@site-data/*`, independent roots, CI/E2E fixtures;
  focused checks, full Vitest and alternate-root build passed.

- [251a - Stage provisioned images under src/assets](../docs/codex/tasks/fixed/20261123/251a-stage-images-under-src-assets.md):
  staging, Git exclusion, dev image endpoint and production build passed.

- [250 - Responsive-изображения OffersCarousel](../docs/codex/tasks/fixed/20261123/250-optimize-offers-responsive-images.md):
  responsive art directions, configured output catalog, mobile layout and
  pointer/touch states passed focused checks and 12 Chromium scenarios.

## Task index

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

- [237 — Общие компоненты каруселей](../docs/codex/tasks/fixed/20261120/237-share-carousel-controls.md):
  принята и архивирована; целевые проверки прошли.

- [213 — Mobile bottom navigation](../docs/codex/tasks/fixed/20261120/213-mobile-bottom-navigation.md)
  and [232 — Group components by feature](../docs/codex/tasks/fixed/20261120/232-group-components-by-feature.md)
  were archived on request. Their handoffs record incomplete verification.

- [236 — Общий каталог и пагинация][task236] завершена и перенесена в `fixed`;
  полный verification прошёл.
- [195 - Integration test automation](../docs/codex/tasks/fixed/20261116/195-automate-integration-test-improvements.md):
  complete; children 196-203 accepted and committed separately. Integration:
  73/73 passed; focused static gates passed. Timing and full-verification
  limits are recorded in parent 195. Remaining roles used Luna High.

- [188 - E2E refactor automation](../docs/codex/tasks/fixed/20261116/188-automate-e2e-refactor.md):
  complete; all E2E refactor tasks 189-194 passed acceptance. Final run:
  309/309 across Chromium, Firefox and WebKit; baseline contracts preserved.

- [172 - Action rail and persistent chat](../docs/codex/tasks/fixed/20261116/172-action-rail-visibility-and-chat.md):
  archived; see task handoff for acceptance and limitations.
- [173](../docs/codex/tasks/backlog/173-enable-callback-delivery.md): backlog;
  awaiting owner decisions; keep delivery disabled.
- [174 - Link component and anchor migration](../docs/codex/tasks/fixed/20261116/174-create-link-component-and-migrate-anchors.md):
  archived; E2E follow-up records one WebKit video fallback failure.
- Test backlog 175-186 covers missing colocated Astro component suites,
  gallery runtime behavior, content exports, async aggregates, route handlers
  and shared type contracts. Start with 175-179 for component/runtime work,
  then 180-186 for TypeScript, content boundaries and smoke-test refactors.
- [187 - Orchestrate test backlog 175-186](../docs/codex/tasks/fixed/20261116/187-automate-test-backlog-175-186.md):
  complete; tasks 175-186 and all final verification gates passed.
- [204 - Content migration automation](../docs/codex/tasks/fixed/20261117/204-automate-content-migration-161-170.md):
  complete; tasks 161-170 have separate commits. Full Vitest: 881/881;
  build: 39 pages; Chromium E2E: 22/22. Full verification was not requested.
- Active tasks: `docs/codex/tasks/todo/`
- Deferred tasks: `docs/codex/tasks/backlog/`
- Completed tasks: `docs/codex/tasks/fixed/yyyyMMdd/`
- Project rules: `AGENTS.md` and `docs/codex/rules/workflow.md`

- Test backlog 175-186 and orchestration task 187 are complete; details are
  archived under `docs/codex/tasks/fixed/20261116/`.
