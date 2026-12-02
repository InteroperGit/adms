# 328 — Карусель карточек

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 2 файлов, 8.8 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/ui/carousel/card-carousel/CardCarousel.astro`
- `src/components/ui/carousel/card-carousel/CarouselControl.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Распределить стили кнопок между CardCarousel и его CarouselControl.
- [ ] Зафиксировать контракт геометрии viewport, track и list на примере
      pricing, ordering и business solutions.
- [ ] Проверить disabled, focus и ширину карточки при одном элементе.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [pricingExamples](../../../../tests/e2e/pricingExamples.spec.ts)
  - [orderingProcess](../../../../tests/e2e/orderingProcess.spec.ts)
  - [businessSolutions](../../../../tests/e2e/businessSolutions.spec.ts)
  - [productionAndGuarantees](../../../../tests/e2e/productionAndGuarantees.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Перетаскивание мышью и касанием, кнопки и клавиатура,
      края дорожки и один элемент.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
