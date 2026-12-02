# 343 — Призывы к действию и навигация статьи

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 5 файлов, 11.8 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/articles/blocks/CalloutBlock.astro`
- `src/components/features/articles/blocks/CatalogCardsBlock.astro`
- `src/components/features/articles/blocks/CtaCard.astro`
- `src/components/features/articles/blocks/DownloadBlock.astro`
- `src/components/features/articles/blocks/TableOfContentsBlock.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [325](./325-interactive-primitives-styles.md), [328](./328-card-carousel-styles.md), [333](./333-catalog-style-ownership.md), [342](./342-article-prose-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать `.cta-button`, `.card-link` и `a:focus-visible` в CtaCard,
      наследование ссылок в оглавлении и отступы CatalogCardsBlock.
- [ ] Сохранить специальные состояния загрузки и reduced motion у DownloadBlock.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [tableOfContents](../../../../tests/e2e/tableOfContents.spec.ts)
  - [catalogCards](../../../../tests/e2e/catalogCards.spec.ts)
  - [content/download](../../../../tests/e2e/content/download.spec.ts)
  - [articleReveal](../../../../tests/e2e/articleReveal.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Якоря и глубокие ссылки, мобильные карточки,
      скачивание, фокус и CTA.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
