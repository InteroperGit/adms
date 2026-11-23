# 254 - Изображения услуг и проектов

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed. Создано 2026-11-22; завершено 2026-11-24.

Общие требования и порядок работ описаны в
[мастер-задаче 251][task251].

## Scope

- Охватить `CatalogCard`, `ServiceCard`, `ProjectCard` и `ServiceVisual`
  на главной, в каталоге, на страницах пагинации и деталях услуг и проектов.
- Сохранить focal point, кадрирование, тексты, ссылки и SVG услуг.
- Учитывать runtime-контент в `data/content/` и растровые исходники в
  `data/content/media/`; staging в `src/assets/generated/media/` выполняет
  общий `prepare:images`.

## Execution

- [x] Перенести задачу в `todo`, сверить ссылки и прочитать применимые правила.
- [x] Применить `astro-best-practices` и `ponytail`. Выполнить плановые роли
      последовательно по настройкам в заголовке, без отдельной делегации.
- [x] Сверить ширину карточек и детальных иллюстраций по маршрутам. Передать
      соответствующие `sizes` через текущие компоненты.
- [x] Проверить, где детальная иллюстрация является кандидатом LCP. Для
      карточек и изображений вне первого экрана применить lazy.
- [x] Проверить локальные runtime-изображения после `prepare:images` на
      карточках услуг и проектов; не дублировать обработку `/media/site/...`
      поверх общего `ResponsiveImage`/resolver.
- [x] Прогнать затронутые тесты и целевые браузерные сценарии из задачи 251.
- [x] Проверить diff и записать фактические модели, команды и результаты
      в Handoff. Закрыть замечания review.

## Acceptance

- [x] Карточки и детали получают варианты по ширине слота, а SVG сохраняют
      исходную геометрию.
- [x] Сетка, позиция объекта в кадре и доступность ссылок сохраняются при
      загрузке и ошибке медиа.
- [x] Runtime-изображения карточек проходят staging и общий pipeline; в
      dev/build выводе нет сломанных исходных `/media/site/...` ссылок.
- [x] Целевые проверки пройдены, результаты записаны в Handoff.

## Handoff

Catalog cards now pass slot-specific `sizes` to the shared `ResponsiveImage`:
project cards use the three-column catalog width, while service cards account
for their auto-fit grid. Standalone service/project detail media uses the
reading column width (`68ch`). `ServiceVisual` now uses the shared responsive
resolver, preserving eager/lazy priority and focal positioning while supporting
staged runtime media and SVG.

The production build staged 22 runtime images, generated 39 routes and 85
optimized candidates. The built quality check passed all 39 routes. A real
production preview at 1280px selected 640w/960w service-card sources at DPR
1/2 and 640w/1200w for service detail media. External Picsum project images
retain native URLs; fixture project SVGs retain their URL and do not gain a
raster `srcset`.

Checks passed: 15 focused component tests; `pnpm check:style`, `pnpm check`
(465 files, no diagnostics), `pnpm format:check`, `pnpm test:types`,
`pnpm verify:boundaries`, `pnpm verify:content`,
`pnpm verify:component-tests`, `pnpm build` and `pnpm verify:quality`.
Responsive routes, service-card layout, no-JavaScript navigation and failed
service-image geometry passed in Chromium, Firefox and WebKit.

The full E2E matrix executed 426 scenarios; 425 passed and one unrelated
Firefox inquiry-delivery scenario failed when checking the consent checkbox
(`tests/e2e/inquiry/inquiryDelivery.spec.ts`, click did not change state).
That failure reproduced independently and is outside this task. The full test
process remained alive after the last scenario and was interrupted; the
task-specific browser checks completed successfully.

No delegation. The primary Codex agent performed implementation, testing and
review; the runtime did not expose the active model ID. No commit was created.

[task251]: ../../../../todo/251-responsive-images-master.md
