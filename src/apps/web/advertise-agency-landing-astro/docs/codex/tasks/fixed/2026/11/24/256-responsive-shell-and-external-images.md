# 256 - Изображения шапки, подвала, отзывов и карты

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed. Создано 2026-11-22;
принято 2026-11-24.

Общие требования и порядок работ описаны в [мастер-задаче
251](../../../../todo/251-responsive-images-master.md).

## Scope

- Охватить `Logo`, `ContactMenu`, `Footer`, `ReviewCard`,
  `YandexReviews` и fallback в `ContactsMap`.
- Проверить фактический формат каждого ресурса, геометрию и доступность
  вариантов для внешних аватаров, бейджей и карты.
- Для локального растрового fallback карты учитывать
  `data/content/media/site/` и общий `resolveImage`; не возвращать оригинал
  карты в `public/`.

## Execution

- [x] Перенести задачу в `todo`, сверить ссылки и прочитать применимые правила.
- [x] Применить `astro-best-practices` и `ponytail`. Выполнить плановые роли
      последовательно по настройкам в заголовке, без отдельной делегации.
- [x] Для масштабируемых растров с доступными вариантами задать подходящие
      кандидаты. Зафиксировать использование SVG и URL с одним размером.
- [x] Проверить fallback карты после `prepare:images`: локальный runtime URL
      должен разрешаться через общий resolver и оставаться доступным при
      отключённом или ошибочном iframe.
- [x] Проверить первый экран, открытие контактного меню, подвал и блокировку
      внешних виджетов. Настроить lazy для некритичных растров.
- [x] Прогнать затронутые тесты и целевые браузерные сценарии из задачи 251.
- [x] Проверить diff и записать фактические модели, команды и результаты
      в Handoff. Закрыть замечания review.

## Acceptance

- [x] Логотип первого экрана отображается сразу с зарезервированными
      размерами. Подвал, отзывы и карта используют подходящий размер и режим
      загрузки для каждого источника.
- [x] При блокировке внешнего iframe или изображения ссылки, подписи
      и резервное содержимое остаются доступны.
- [x] Локальный map fallback проходит общий runtime media pipeline и
      отображается без доступного iframe.
- [x] Целевые проверки пройдены, результаты записаны в Handoff.

## Handoff

Implementation and task acceptance are complete. The audited components already
met the requested media behavior, so production component code did not need
changes. Added browser checks for local shell fallbacks and blocked review
portraits.

- The primary agent performed executor, tester and reviewer steps sequentially;
  no delegation was used. The runtime did not expose its exact model ID.
- Focused component tests passed: 6 files, 18 tests.
- Focused browser checks passed: 12 scenarios across Chromium, Firefox and
  WebKit. They cover the eager logo, local map and review fallbacks, and review
  attribution after its external portrait is blocked.
- `prepare:images` staged 22 runtime media files. `pnpm build` emitted four
  map-placeholder candidates; `dist/index.html` uses the optimized WebP
  runtime URL and responsive `srcset`.
- Final gates passed: formatting, lint, boundaries, content, Astro/style check,
  type contracts, component-test placement, 177 Vitest files / 1004 tests,
  coverage thresholds, production build and quality checks for 39 routes.
- Full `pnpm test:e2e` completed with 429/432 scenarios passing. The three
  failures are in the unrelated `headerSettings.spec.ts` scroll assertion for
  `inert` on `[data-action-rail-host]`; a focused rerun reproduced it in all
  three browsers. No 256 scenario failed.
- Review found no task-scoped defects. The unrelated header failure remains
  outside this task and is recorded for follow-up.
