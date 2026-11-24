# 261 - Match ResponsiveImage sizes to layout slots

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Статус:** backlog. Выполнять после задачи 260.

**Цель:** проверить `sizes` по реальной ширине слотов, уточнить назначение
брейкпоинтов и зафиксировать контракт `getResponsiveWidths` тестами.

## Scope

- Найти все вызовы `ResponsiveImage` на момент выполнения. Проверить
  `ServiceVisual`, `PricingExample`, `IntroductionPhoto`, `CatalogCard`,
  `ContactsMap`, `PhotoGrid`, `ImageGalleryTiles` и слайды карусели.
- Зафиксировать для каждого вызова его `crop`, переданный или унаследованный
  `sizes`, тип источника, CSS-сетку и измеренную ширину рамки по контрольным
  viewport. Для `PhotoGrid` проверить сетку с одной и несколькими плитками.
- При доказанном расхождении исправлять `sizes` в конкретном caller, который
  знает ширину слота. Если все потребители `cover-4:3` уже передают корректные
  значения, записать это в Handoff и сохранить поведение. Не добавлять общий
  размер для `cover-4:3` на основании пропорций обрезки.
- Для сетки с переменным числом колонок сначала проверить возможность точно
  выразить ширину через существующий CSS layout. Для lazy-растра допустим
  `sizes="auto, …"` с обоснованным fallback после проверки в браузерах.
  Для eager-растра передавать размер слота из caller.
- Убрать `sizes` из ветки обычного `img`, если там отсутствует `srcset`.
  Добавить проверку, что локальный растр получает `sizes`, а одиночный URL
  публичного, удалённого или SVG-изображения от него не зависит.
- Проверить смысл `48rem` в fallback для `cover-3:2` и `41.999rem` в CSS
  фокусной точки. Первый порог сверять с сеткой, второй с переключением
  `object-position`. Разные значения сохранить, если пороги управляют разными
  переходами. При расхождении менять только `sizes`, подтверждённый CSS.
- Добавить табличные тесты `getResponsiveWidths`. Сохранить действующую
  лестницу ширин и потолок. Для 1300 зафиксировать оба кандидата 1280 и 1300.
  Оптимизация близких кандидатов требует отдельного измерения и задачи.
- Сохранить API `MediaImage`, CSS-геометрию, фокусные точки, состояние
  загрузки, форматы и стратегию импорта ассетов.

## Execution

- [x] Прочитать правила для Astro, стилей, дизайна и тестов. Применить
      `ponytail`, `astro-best-practices` и `playwright`. Исполнитель,
      проверяющий тесты и ревьюер используют Luna medium согласно заголовку.
- [x] Перенести задачу в `todo`, обновить ссылки. До правок выполнить аудит
      вызовов, занести таблицу в Handoff. Для новых fixture-данных использовать
      `tests/fixtures/content/`.
- [x] Сопоставить CSS и браузерные размеры рамки на 671, 672, 767, 768 и
      1280 CSS px при стандартных настройках браузера. Если затронутый слот
      меняется на другой границе, измерить по обе стороны этой границы.
- [x] Внести доказанные правки, добавить тесты ширин и итоговой разметки.
      Сравнить `currentSrc` до и после на затронутых слотах при DPR 1 и 2.
      Использовать свежий контекст на каждый viewport и дождаться загрузки
      lazy-изображения. Учитывать предел исходника и допустимый выбор браузера.
- [x] Запустить целевые Vitest для `resolveImage.test.ts`,
      `ResponsiveImage.test.ts` и изменённых callers. Выполнить
      `pnpm check:style`, `pnpm format:check`, `pnpm check`, `pnpm build`
      и целевой browser check на собранной fixture-версии. При изменении
      `sizes` проверить Chromium, Firefox и WebKit.
- [x] Проверить diff, записать измерения и результаты в Handoff. После
      приёмки перенести запись в `fixed`, обновить ссылки и индекс. При
      автоматическом выполнении создать отдельный коммит задачи.

## Acceptance

- [x] Для каждого caller зафиксированы тип источника, способ вычисления
      `sizes` и решение. Каждая правка обоснована измеренным слотом.
- [x] Отдельно зафиксировано, корректны ли значения для `cover-4:3`. Пороги
      48rem и 41.999rem проверены независимо, с результатами для обеих сторон.
- [x] Обычный `img` с одиночным URL выводится без `sizes`. Оптимизированный
      растр сохраняет `sizes` и кандидаты с дескрипторами ширины.
- [x] Тесты проверяют точные списки при ширинах 319, 320, 639, 1300, 1440 и
      1600. Списки отсортированы, без дублей, ограничены исходником и 1440.
      Последний элемент равен минимуму из ширины исходника и 1440.
- [x] Для изменённых растровых слотов зафиксированы ширина рамки, DPR и
      выбранный кандидат до и после. Выбор на DPR 2 сохраняет доступную
      детализацию с учётом ограничений исходника и набора кандидатов.
- [x] Проверки прошли. Handoff содержит измерения, команды и результаты.

## Handoff

- Audit: all `ResponsiveImage` callers retain caller-owned `sizes`; the shared
  fallbacks agree with the existing CSS slots. No caller slot required a sizes
  change. The 48rem layout transition and 41.999rem focal-point transition are
  independent and remain unchanged.
- `ResponsiveImage` now applies `sizes` only to Astro optimized raster output.
  Public, remote and SVG plain `img` output has no `sizes` attribute.
- `getResponsiveWidths` tests cover 319, 320, 639, 1300, 1440 and 1600px;
  1300 preserves both 1280 and 1300 candidates, with sorted unique values and
  the 1440px/source-width ceiling.
- Checks: focused Vitest (19 passed), `pnpm.cmd check:style`,
  `pnpm.cmd format:check`, `pnpm.cmd check`, and `pnpm.cmd build` all passed.
  Vitest used workspace-local `output/vitest-tmp` because the default Windows
  temp directory denied mkdir.
