# 336 — Решения для бизнеса и процесс заказа

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 6 файлов, 15.1 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/sections/business-solutions/BusinessSolutionCard.astro`
- `src/components/sections/business-solutions/BusinessSolutionsSection.astro`
- `src/components/sections/business-solutions/media/BusinessSolutionGallery.astro`
- `src/components/sections/ordering-process/OrderingProcessSection.astro`
- `src/components/sections/ordering-process/OrderingResponsibilities.astro`
- `src/components/sections/ordering-process/OrderingStepCard.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [328](./328-card-carousel-styles.md), [329](./329-image-carousel-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Сверить позиционные селекторы списка и слотов CardCarousel после задачи
      328.
- [ ] Отделить отступы секций от размера элемента дорожки.
- [ ] Проверить область `.solution-gallery` и вложенной ImageCarousel после
      задачи 329.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [businessSolutions](../../../../tests/e2e/businessSolutions.spec.ts)
  - [orderingProcess](../../../../tests/e2e/orderingProcess.spec.ts)
  - [media/carousel](../../../../tests/e2e/media/carousel.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Последний элемент, адаптивные карточки, вложенная
      галерея, drag и клики по ссылкам.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
