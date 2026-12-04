# Codex Task Handoff

Updated: 2026-12-02

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

- [357 - Right panel in the About section](../docs/codex/tasks/todo/357-about-process-panel.md): implement the four-step panel and strapline from the mockup.
- [353 - Mobile menu](../docs/codex/tasks/fixed/2026/12/04/353-redesign-mobile-menu.md): archived at user request; final verification and browser zoom remain open.




## Deferred tasks

- [319–344 — Рефакторинг стилей Astro](../docs/codex/tasks/plan/20261202-component-style-refactoring.md)
  4 карточки по 8–9 правок CSS. Футер (319) и шапка (320) выполнены.

- Блоки статей: [299–300, 302, 304–307](../docs/codex/tasks/backlog/299-article-inline-formatting.md) в порядке реализации и [308–312](../docs/codex/tasks/backlog/308-article-key-metrics.md) с условиями старта. Все карточки в [backlog](../docs/codex/tasks/backlog/).

- [298 - Единые границы адаптивных режимов](../docs/codex/tasks/fixed/2026/11/30/298-unify-responsive-breakpoints.md):
  fixed; pnpm verify passed (565 E2E passed, 8 skipped).

- [296 - Ошибки SITE_MODE в тестах](../docs/codex/tasks/fixed/2026/11/30/296-site-mode-test-failures.md): выполнена; проверки и браузерная матрица прошли.

- [295 - Инвентаризация daisyUI и задачи на постепенный отказ](../docs/codex/tasks/fixed/2026/12/03/295-inventory-daisyui-migration.md): fixed; миграция завершена задачей 348.

- [294 - Управление режимом сайта через окружение](../docs/codex/tasks/backlog/294-environment-driven-site-modes.md): backlog; унификация
  `development`/`production`, env-priority resolver и команды сборки.
- [289 - Consolidate style checks in ESLint](../docs/codex/tasks/fixed/2026/11/26/289-consolidate-style-checks.md): completed; ESLint owns line length and the dedicated script was removed.
- [269 - Restore verification baseline](../docs/codex/tasks/backlog/269-restore-verification-baseline.md): unrelated failures found during 266.

- [264 - Define and implement site data responsibility layout](../docs/codex/tasks/fixed/2026/11/25/264-regroup-site-data.md): runtime ownership layout completed; focused checks passed.
- [265 - Regroup site templates, fixtures, manifests, and provisioning](../docs/codex/tasks/fixed/2026/11/25/265-regroup-site-templates-and-fixtures.md): template and fixture paths regrouped; focused checks passed.

- [267 - Apply operating mode to integrations and forms](../docs/codex/tasks/fixed/2026/11/25/267-apply-site-mode-integrations.md)
- [268 - Accept regrouped site data and operating mode](../docs/codex/tasks/backlog/268-accept-regrouped-site-data-and-mode.md)
- [262 - Localize project article images](../docs/codex/tasks/fixed/2026/11/24/262-localize-project-images.md): 61 project images localized; build and content checks passed.
- [263 - Localize service article images](../docs/codex/tasks/fixed/2026/11/25/263-localize-service-images.md): archived at user request; verification remains open.
- [260 - Fix ResponsiveImage loading and error states](../docs/codex/tasks/backlog/260-fix-responsive-image-loading-state.md): loading, error, SVG and live-region corrections.
- [261 - Match ResponsiveImage sizes to layout slots](../docs/codex/tasks/fixed/2026/11/24/261-review-responsive-image-sizes.md): fixed; plain images omit `sizes`, width boundaries are covered.

## Recent completed work

- [356 - Introduction](../docs/codex/tasks/fixed/2026/12/04/356-redesign-introduction-section.md): archived at user request; full verification and visual acceptance remain open.

- [355 - Переиспользуемые карточки услуг](../docs/codex/tasks/fixed/2026/12/04/355-reusable-service-cards.md): перенесена по запросу; полная проверка и визуальная приёмка остаются открыты.

- [354 - CarouselStatus](../docs/codex/tasks/fixed/2026/12/04/354-carousel-status.md): archived at user request; full verification, ring acceptance and 44px position targets remain open.

- [350 - Типографика Terra](../docs/codex/tasks/fixed/2026/12/03/350-terra-typography.md) и [352 - Общие типографические роли](../docs/codex/tasks/fixed/2026/12/03/352-shared-typography-roles.md): перенесены по запросу; проверка масштаба 200% и приёмка не завершены.

- [351 - Организовать общие стили](../docs/codex/tasks/fixed/2026/12/03/351-organize-core-styles.md): перенесена по запросу владельца; проверки не завершены.

- [346 - Shared UI without DaisyUI](../docs/codex/tasks/fixed/2026/12/02/346-daisyui-ui-components.md): completed; full verification passed.

- [345 - Собственные foundation-токены вместо DaisyUI](../docs/codex/tasks/fixed/2026/12/02/345-daisyui-foundations.md): completed; first-party semantic theme tokens, no-JS fallback, and 16 Chromium E2E checks passed.

- [342 — Оформление статей, каталога и форм](../docs/codex/tasks/fixed/2026/12/02/342-article-prose-styles.md): архивирована по запросу; приёмка и E2E не завершены.

- [328 — Карусель карточек, цены и миниатюры](../docs/codex/tasks/fixed/2026/12/02/328-card-carousel-styles.md): архивирована по запросу; полная проверка и визуальная приёмка не завершены.

- [327 — Кадрирование изображений](../docs/codex/tasks/fixed/2026/12/02/327-responsive-image-styles.md): перенесена в fixed по запросу; полная проверка и приёмка не завершены.

- [321 - Navigation and action rail](../docs/codex/tasks/fixed/2026/12/02/321-navigation-style-ownership.md): archived on request; full verification and visual acceptance remain incomplete.

- [318 - Декомпозировать Footer](../docs/codex/tasks/fixed/2026/12/02/318-decompose-footer.md): fixed по запросу; базовые проверки прошли, полная браузерная матрица не завершена.

- [315 - Изолировать стили Astro-компонентов](../docs/codex/tasks/fixed/2026/12/01/315-scope-astro-component-styles.md): выполнена; полный `pnpm verify` прошёл, включая 584 E2E-теста в трёх браузерах.

- [304 - Article download](../docs/codex/tasks/fixed/2026/12/01/304-article-download.md): completed; verification recorded in task.

- [303 - Вопросы и ответы в статье](../docs/codex/tasks/fixed/2026/12/01/303-article-faq.md): выполнена; проверки и просмотр страницы записаны в задаче.

- [301 - Карточки из каталогов](../docs/codex/tasks/fixed/2026/12/01/301-article-catalog-cards.md): выполнена; карточки статей показаны в карусели.

- [293 - Pricing carousel E2E reliability](../docs/codex/tasks/fixed/2026/11/29/293-pricing-carousel-e2e-reliability.md): archived at user request; full verification remains open.

- [291 - Lightbox thumbnail carousel](../docs/codex/tasks/fixed/2026/11/27/291-lightbox-thumbnail-carousel.md): archived at user request; full verification remains open.

- [271 - About media](../docs/codex/tasks/fixed/2026/11/26/271-about-media.md): archived at user request; full E2E failures tracked in task 288.

- [266 - Centralize site operating mode](../docs/codex/tasks/fixed/2026/11/25/266-centralize-site-mode.md): complete; unrelated failures are tracked in 269.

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

- [172 - Action rail and persistent chat](../docs/codex/tasks/todo/172-action-rail-visibility-and-chat.md):
  implemented by Luna; await user decision before improvements.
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
- [204](../docs/codex/tasks/todo/204-automate-content-migration-161-170.md):
  active; 161-163 accepted and archived separately; next is task 164.
- Content migration: 163 settings moved with six SHA-256 matches; focused
  content, type, integration, build and Chromium E2E checks passed.
  Skip external asset reachability checks per the user's regional-access note.
  [Migration plan](../docs/codex/tasks/plan/20261114_site-content-structure-migration-plan.md)
- Plans and UI decisions:
  [component review](../docs/codex/tasks/plan/20261022-ui-components-review.md)
- Active tasks: `docs/codex/tasks/todo/`
- Deferred tasks: `docs/codex/tasks/backlog/`
- Completed tasks: `docs/codex/tasks/fixed/yyyyMMdd/`
- Project rules: `AGENTS.md` and `docs/codex/rules/workflow.md`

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
