# 339 — Отзывы и вопросы

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 6 файлов, 10.9 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/articles/blocks/FaqBlock.astro`
- `src/components/features/faq/Faq.astro`
- `src/components/features/reviews/ReviewCard.astro`
- `src/components/features/reviews/YandexReviews.astro`
- `src/components/sections/faq/FaqSection.astro`
- `src/components/sections/reviews/ReviewsSection.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [325](./325-interactive-primitives-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать селекторы `.faq-item` и `::details-content` на границе Faq и
      Disclosure.
- [ ] Сохранить два места показа FAQ и стили открытого состояния.
- [ ] Сверить размеры карточек отзывов и поведение при недоступности внешнего
      медиа.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [reviewCard](../../../../tests/e2e/reviewCard.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)
  - [responsive](../../../../tests/e2e/responsive.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Раскрытие FAQ в статье и на главной, фокус, reduced
      motion и отзыв с длинным текстом.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
