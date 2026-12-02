# 333 — Каталог и пагинация

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 7 файлов, 18.4 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/catalog/Catalog.astro`
- `src/components/features/catalog/CatalogCard.astro`
- `src/components/features/catalog/CatalogControls.astro`
- `src/components/features/catalog/CatalogCount.astro`
- `src/components/features/catalog/CatalogEmpty.astro`
- `src/components/features/catalog/CatalogGrid.astro`
- `src/components/ui/pagination/Pagination.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [326](./326-layout-primitives-styles.md), [327](./327-responsive-image-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Сверить адаптивную сетку, оформление фрейма CatalogCard и область
      пагинации.
- [ ] Проверить зависимости от общего Card и ResponsiveImage.
- [ ] Установить владельца геометрии карточки, состояния и размера контролов.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [content/catalog](../../../../tests/e2e/content/catalog.spec.ts)
  - [content/catalogPagination](../../../../tests/e2e/content/catalogPagination.spec.ts)
  - [catalogCards](../../../../tests/e2e/catalogCards.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Фильтр, счётчик, пустая выдача, текущая страница,
      узкий экран и переходы по URL.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
