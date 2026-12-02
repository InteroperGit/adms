# 330 — Цилиндрическая карусель и предложения

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 5 файлов, 21.9 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/sections/offers-carousel/CarouselCard.astro`
- `src/components/sections/offers-carousel/OffersCarouselSection.astro`
- `src/components/sections/offers-carousel/OffersCarouselView.astro`
- `src/components/ui/carousel/cylinder-carousel/CarouselControl.astro`
- `src/components/ui/carousel/cylinder-carousel/CylinderCarousel.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Проверить границы оформления точек и контролов между OffersCarouselView и
      CylinderCarousel.
- [ ] Сохранить защиту нативных действий интерактивных потомков.
- [ ] Сверить порог 352 px и оформление в явной и системной темах.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [media/carousel](../../../../tests/e2e/media/carousel.spec.ts)
  - [responsive](../../../../tests/e2e/responsive.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Наложение и переключение карточек, клики CTA, drag,
      узкие экраны и reduced motion.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
