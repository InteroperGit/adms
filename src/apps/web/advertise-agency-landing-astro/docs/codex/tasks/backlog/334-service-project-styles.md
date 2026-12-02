# 334 — Услуги и проекты

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 8 файлов, 17.8 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/projects/ProjectArticleActions.astro`
- `src/components/features/projects/ProjectCard.astro`
- `src/components/features/projects/ProjectDetailHeader.astro`
- `src/components/features/services/ServiceArticle.astro`
- `src/components/features/services/ServiceCard.astro`
- `src/components/features/services/ServiceVisual.astro`
- `src/components/sections/projects/ProjectsSection.astro`
- `src/components/sections/services/ServicesSection.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [326](./326-layout-primitives-styles.md), [327](./327-responsive-image-styles.md), [342](./342-article-prose-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать `.service-reading`, `.service-actions :global(.btn)` и селекторы
      внутреннего фрейма ServiceVisual.
- [ ] Свести адаптивное оформление карточек к их владельцам.
- [ ] Сверить использование Section в двух секциях.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [services](../../../../tests/e2e/services.spec.ts)
  - [content/catalog](../../../../tests/e2e/content/catalog.spec.ts)
  - [responsive](../../../../tests/e2e/responsive.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Главная, страницы услуг и проектов, карточки, CTA,
      изображения и заголовки при длинном тексте.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
