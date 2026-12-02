# 335 — Вступление, о компании и контакты

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 6 файлов, 13.7 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/sections/about/AboutIntroduction.astro`
- `src/components/sections/about/AboutSection.astro`
- `src/components/sections/contacts/ContactsMap.astro`
- `src/components/sections/contacts/ContactsSection.astro`
- `src/components/sections/introduction/IntroductionPhoto.astro`
- `src/components/sections/introduction/IntroductionSection.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [319](../fixed/2026/12/02/319-footer-style-ownership.md), [326](./326-layout-primitives-styles.md), [327](./327-responsive-image-styles.md), [329](./329-image-carousel-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать `.opening-media`, `.opening-actions` и селекторы фрейма
      IntroductionPhoto и ContactsMap.
- [ ] Оставить размещение в секциях, оформление медиа в соответствующих
      компонентах.
- [ ] Сверить разные вызовы ContactInfo после задачи 319.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [responsive](../../../../tests/e2e/responsive.spec.ts)
  - [media/shellExternalMedia](../../../../tests/e2e/media/shellExternalMedia.spec.ts)
  - [footer](../../../../tests/e2e/footer.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Мобильная и широкая вёрстка, изображение и карта,
      контакты и доступные ссылки.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
