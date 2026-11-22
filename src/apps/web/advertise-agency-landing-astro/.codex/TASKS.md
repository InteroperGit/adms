# Codex Task Handoff

Updated: 2026-11-22

`.codex/TASKS.md` is a compact handoff, not a historical task journal. Detailed
scope and verification belong to the linked task files.

## Active tasks

Task 174 is implemented; verification follow-up is pending the user's explicit
request to run the full checks.
UI task 171 is archived; delivery is deferred to task 173.
Task 252 moved to fixed at user request; implementation review and fixture
baseline are recorded. Context7 for exact Astro 7.4.12 remains incomplete, so
this archival move does not claim full acceptance.

## Recent completed work

- [245 - Shared card interaction styles][task245]: children 246-248 accepted;
  411 component, 73 integration and 132 browser tests passed across three
  browsers. Card backgrounds remain unchanged on hover/focus.

- [243 - Унифицировать секции главной страницы](../docs/codex/tasks/fixed/20261122/243-unify-homepage-sections.md):
  sections share the common component; mobile header behavior, service CTA,
  spacing and responsive layouts passed focused checks.
- [240 - Pricing examples carousel](../docs/codex/tasks/fixed/20261122/240-use-card-carousel-for-pricing-examples.md):
  all acceptance checks passed; 30 focused tests and 12 E2E scenarios across
  Chromium, Firefox and WebKit passed.
- [241 - Business solutions carousel](../docs/codex/tasks/fixed/20261121/241-use-card-carousel-for-business-solutions.md):
  responsive widths, aligned image-first card sections, spaced centered bottom
  actions, matching pricing CTA sizing and taller galleries without visible
  captions passed.
- Tasks [212](../docs/codex/tasks/fixed/20261120/212-responsive-agency-footer.md),
  [229](../docs/codex/tasks/fixed/20261120/229-extract-reusable-section-components.md)
  and [235](../docs/codex/tasks/fixed/20261120/235-move-article-renderers-to-features.md)
  are accepted and archived; verification results are in their handoffs.
- [234 - Remove validation and bundle warnings](../docs/codex/tasks/fixed/20261119/234-remove-build-warnings.md): focused tests, Astro checks, build and Chromium chart/no-JavaScript checks passed.
- [214][task214], [230][task230] and [231][task231]:
  implemented and accepted; focused checks are recorded in their handoffs. Full
  verification was not requested.

[task214]:
  ../docs/codex/tasks/fixed/20261119/214-offers-carousel-neighbor-previews.md
[task230]:
  ../docs/codex/tasks/fixed/20261119/230-create-cylinder-carousel.md
[task231]:
  ../docs/codex/tasks/fixed/20261119/231-simplify-mobile-header-contacts.md

- [233 - Shared media and catalog card](../docs/codex/tasks/fixed/20261119/233-extract-shared-media-and-catalog-card.md):
  complete; 75 focused unit/integration tests and 26 Chromium scenarios passed;
  Astro, types, boundaries, test placement and build passed.

- [228 - Home section refactor](../docs/codex/tasks/fixed/20261119/228-home-section-refactor-master.md):
  complete; children 216–227 accepted in separate commits. Focused component,
  integration, Astro, boundary and Chromium checks passed. Full verification was
  not requested.

- [215 - Reorganize components by responsibility](../docs/codex/tasks/fixed/20261120/215-reorganize-components-by-responsibility.md):
  implemented; 369 focused unit/integration tests passed, Astro and architecture
  checks passed. Targeted E2E passed after fixing WebKit theme event handling;
  Preferences rerun passed 24/24 across three browsers. Complete and archived.

- [171 - Header navigation and contact menu](../docs/codex/tasks/fixed/20261115/171-header-navigation-and-contact-menu.md):
  UI complete; menus, keyboard navigation and callback modal verified; global
  verification limitations recorded; delivery deferred to task 173.
- [160 - Optimize scripts](../docs/codex/tasks/fixed/20261114/160-optimize-maintained-scripts.md):
  implemented; 19 maintained scripts; formatting/E2E limitations recorded.

- [159 ? Compact development rules](../docs/codex/tasks/fixed/20261113/159-compact-and-restructure-project-rules.md):
  implemented; known E2E/format failures recorded.

- [158 — Section headings](../docs/codex/tasks/fixed/20261105/158-unify-section-headings-and-subtitles.md):
  complete.
- [155 — Services section](../docs/codex/tasks/fixed/20261105/155-improve-services-section-visual-ux-and-code.md):
  complete.

## Task index

- [252 - Общие правила вывода адаптивных изображений][task252]:
  moved to fixed at user request; Context7 check remains incomplete.
  No production or post-change comparison.

- [250 - Responsive-изображения OffersCarousel](../docs/codex/tasks/backlog/250-optimize-offers-responsive-images.md):
  backlog; Astro image pipeline, responsive CTA and pointer behavior.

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
- [205 - Content refactor](../docs/codex/tasks/fixed/20261117/205-content-refactor-master.md):
  complete; tasks 206-211 accepted in separate local commits. Focused checks,
  15-route build quality and Chromium E2E 48/48 passed; full verification was
  not requested.
- [206 - Content audit and baseline](../docs/codex/tasks/fixed/20261117/206-content-audit-baseline.md):
  accepted; synthetic build and article timing evidence recorded.
- Content migration: task 169 moved pages and normalized JSON filenames to
  camelCase with 30 SHA-256 matches; focused tests, isolated provisioning,
  E2E, check and build passed.
  Skip external asset reachability checks per the user's regional-access note.
  [Migration plan](../docs/codex/tasks/plan/20261114_site-content-structure-migration-plan.md)
- Plans and UI decisions:
  [component review](../docs/codex/tasks/plan/20261022-ui-components-review.md)
- Active tasks: `docs/codex/tasks/todo/`
- Deferred tasks: `docs/codex/tasks/backlog/`
- Completed tasks: `docs/codex/tasks/fixed/yyyyMMdd/`
- Project rules: `AGENTS.md` and `docs/codex/rules/workflow.md`

## Test backlog

- 175: `docs/codex/tasks/fixed/20261116/175-card-component-tests.md`
- 176: `docs/codex/tasks/fixed/20261116/176-carousel-indicator-component-tests.md`
- 177: `docs/codex/tasks/fixed/20261116/177-header-small-component-tests.md`
- 178: `docs/codex/tasks/fixed/20261116/178-gallery-renderer-component-tests.md`
- 179: `docs/codex/tasks/fixed/20261116/179-image-gallery-runtime-tests.md`
- 180: `docs/codex/tasks/fixed/20261116/180-simple-content-export-tests.md`
- 181: `docs/codex/tasks/fixed/20261116/181-content-copy-export-tests-a.md`
- 182: `docs/codex/tasks/fixed/20261116/182-content-copy-export-tests-b.md`
- 183: `docs/codex/tasks/fixed/20261116/183-async-content-aggregate-tests.md`
- 184: `docs/codex/tasks/fixed/20261116/184-content-collection-and-route-tests.md`
- 185: `docs/codex/tasks/fixed/20261116/185-shared-type-contract-tests.md`
- 186: `docs/codex/tasks/fixed/20261116/186-logo-component-test-refactor.md`
- 187: `docs/codex/tasks/fixed/20261116/187-automate-test-backlog-175-186.md`

[task236]: ../docs/codex/tasks/fixed/20261120/236-extract-shared-catalog.md
[task238]:
  ../docs/codex/tasks/fixed/20261121/238-create-card-carousel.md
[task245]: ../docs/codex/tasks/fixed/20261122/245-share-card-interaction-styles.md
