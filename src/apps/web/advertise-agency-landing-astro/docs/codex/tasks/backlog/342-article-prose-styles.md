# 342 — Проза и композиция статьи

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 7 файлов, 20.4 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/articles/blocks/FootnoteBlock.astro`
- `src/components/features/articles/blocks/HeadingBlock.astro`
- `src/components/features/articles/blocks/ListBlock.astro`
- `src/components/features/articles/blocks/ParagraphBlock.astro`
- `src/components/features/articles/blocks/QuoteBlock.astro`
- `src/components/features/articles/common/ArticleSource.astro`
- `src/components/features/articles/ContentBlocks.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Проверить глобальные правила абзацев, списков и ссылок внутри
      ContentBlocks.
- [ ] Оставить общую вертикальную композицию у контейнера, типографику и
      состояния у блоков.
- [ ] Проверить исключение `catalog-cards` и вложенный текст.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [articleReveal](../../../../tests/e2e/articleReveal.spec.ts)
  - [services](../../../../tests/e2e/services.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Ссылки и фокус, списки и сноски, строки при узкой
      ширине, reveal и работа без JS.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
