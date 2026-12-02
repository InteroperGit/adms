# 344 — Медиа и данные в статье

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 5 файлов, 23.5 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/articles/blocks/ChartBlock.astro`
- `src/components/features/articles/blocks/ImageBlock.astro`
- `src/components/features/articles/blocks/ImageGalleryBlock.astro`
- `src/components/features/articles/blocks/TableBlock.astro`
- `src/components/features/articles/blocks/VideoBlock.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [327](./327-responsive-image-styles.md), [331](./331-gallery-grid-styles.md), [342](./342-article-prose-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Проверить структурные селекторы серий диаграммы и чётных строк таблицы.
- [ ] Сохранить их там, где позиция намеренно задаёт оформление.
- [ ] Сверить глобальные селекторы галереи, печать таблицы и видео, reduced
      motion и мобильную ширину.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [content/contentMedia](../../../../tests/e2e/content/contentMedia.spec.ts)
  - [content/contentTable](../../../../tests/e2e/content/contentTable.spec.ts)
  - [media/gallery](../../../../tests/e2e/media/gallery.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Легенда, горизонтальная прокрутка таблицы, печать,
      подписи изображений и загрузка/ошибка видео.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
