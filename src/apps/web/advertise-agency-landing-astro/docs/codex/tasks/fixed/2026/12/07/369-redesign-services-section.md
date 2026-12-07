# 369 — Переработать секцию «Наши услуги»

- **Исполнитель:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Тестировщик:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Ревьюер:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (2026-12-07), перенесена по запросу пользователя с незавершёнными пунктами ниже.
Зависимость: [задача 368](../../../../backlog/368-unify-heading-styles.md).

## Scope

- Обновить главную секцию `services` по макету `output/claude_code/new_theme/services_section.png`.
- Сохранить `Introduction` без изменений.
- Использовать `ServicePromoCard` для всех карточек секции.
- Выделение матрицы в отдельный компонент выполнено в [задаче 374](374-services-card-grid-matrix.md).

## Execution

- [x] Заменить рендер карточек в `ServicesSection.astro` на отдельную сетку; не переиспользовать `IntroductionCardGrid`.
- [x] Добавить адаптивную CSS-сетку: одна колонка по умолчанию и четыре колонки на `--viewport-desktop`; размеры карточек задаются классами по настройкам представления.
- [x] Проверить разметку композиции на наборе из восьми карточек в `ServicesCardGrid.test.ts`.
- [ ] Проверить геометрию композиции из восьми карточек в браузере.
- [x] Preserve catalog order; store required per-service layout metadata in runtime content and validate it with the schema.
- [ ] На узком экране сбрасывать геометрию и обеспечить одинаковую высоту карточек при сохранении цветов и порядка.
- [ ] Добавить в заголовок секции кнопку `Button` на `/services` с подписью «Все услуги» и вариантом `outline`. Сейчас используется `cta`.
- [x] Keep `h2` in shared `Section`; shared styles left-align headings and subtitles across all sections.
- [x] Создать `src/pages/services/index.astro` со списком доступных ссылок из `visibleServices`.
- [x] Store required presentation settings in `data/content/`; schema constrains `width` to 1-4 and `height` to 1-2.
- [ ] Добавить и пройти компонентные, контентные и маршрутные тесты размеров сетки, мобильной раскладки, вариантов действия и `/services`.
- [x] Пройти существующие выборочные тесты карточек, сетки, секции и схемы услуг (23 теста).
- [x] Пройти `pnpm verify:content` и `pnpm check`.
- [ ] Выполнить применимые финальные проверки из `docs/codex/rules/verification.md`.
- [ ] Проверить полный diff и разрешить замечания перед закрытием задачи.

## Acceptance

- [x] Секция содержит `h2`, описание и кнопку «Все услуги».
- [x] Все карточки секции создаются через `ServicePromoCard`.
- [ ] На широком экране используются четыре колонки и заданные размеры; нижняя карточка занимает четыре колонки и один ряд.
- [ ] На узком экране карточки идут одной колонкой одинаковой высоты, сохраняя цвета и порядок.
- [ ] Только действие нижней полноширинной карточки имеет светлый залитый вид.
- [ ] `/services` открывается и содержит рабочие ссылки на услуги.
- [ ] Подтвердить, что `Introduction` не изменена: в рабочем дереве есть изменения её компонента и контента.

## Handoff

Updated `Section.astro`, `ServicesSection.astro`, `ServicePromoCard.astro`, service catalog types and schema, and runtime service content. Added `src/pages/services/index.astro`. Repaired service content encoding. Presentation settings and the eight-card copy/layout from `output/claude_code/new_theme/services_section.png` are stored in runtime content; `ServicesSection.astro` has no fallback defaults.

Checks: `pnpm.cmd format` completed. Focused `Section.test.ts`, `ServicesSection.test.ts`, and `services.test.ts` passed (19 tests). `pnpm.cmd check` passed with no errors. Full tests, `pnpm verify`, route checks, and browser/visual review have not been run.

Remaining: verify the eight-card composition and mobile geometry in a browser, finish route and grid tests, then run applicable final checks and visual review.

Further check: corrected `ServicesSection.test.ts` to check the visible card
actions. The four focused service test files passed (23 tests), as did
`pnpm.cmd verify:content` and `pnpm.cmd check`. Browser verification remains
open: Playwright CLI could not create its daemon directory due to EPERM.
The full suite was not run at the user's request.
