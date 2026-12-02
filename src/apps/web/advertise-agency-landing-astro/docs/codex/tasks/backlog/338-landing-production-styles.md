# 338 — Производство и гарантии

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 8 файлов, 12.6 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.astro`
- `src/components/sections/production-and-guarantees/evidence/ProductionEvidenceGroup.astro`
- `src/components/sections/production-and-guarantees/GuidanceCard.astro`
- `src/components/sections/production-and-guarantees/MaintenanceDetails.astro`
- `src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.astro`
- `src/components/sections/production-and-guarantees/ProductionGuidance.astro`
- `src/components/sections/production-and-guarantees/warranty/WarrantyCard.astro`
- `src/components/sections/production-and-guarantees/warranty/WarrantyTerms.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [325](./325-interactive-primitives-styles.md), [328](./328-card-carousel-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать `.production-action :global(.site-button)` и геометрию
      `.card-carousel-*` в ProductionGuidance после задачи 328.
- [ ] Проверить классы и локальные правила карточек доказательств, обслуживания
      и гарантий.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [productionAndGuarantees](../../../../tests/e2e/productionAndGuarantees.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Мобильные карточки, широкая сетка, ссылка действия,
      заголовки и длинный текст.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
