# 346 - Замена DaisyUI shared UI и content компонентов

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Статус:** todo, в работе.

## Scope

- Заменить `btn`, `card`, `menu`, `tooltip`, `stats` и utility-классы в shared UI, navigation и content.
- Сохранить семантику, focus, responsive layout, reduced motion и темы.

## Execution

- [x] Обновить компоненты и их colocated tests после задачи 345.
- [x] Проверить динамические `class:list` ветки и tooltip placement.
- [x] Выполнить component, CSS, check и browser проверки.

## Acceptance

- [x] Shared UI не зависит от DaisyUI classes и сохраняет observable behavior.
- [x] Existing tests and accessibility matrix pass.

## Handoff

Shared Button, Tooltip, navigation, header controls and cookie actions use
first-party styles. Card and Stats already had first-party styles. Semantic
color utilities use the tokens introduced in 345. Form classes remain for 347.
Footer brand wrapping was corrected after the Firefox 200% text check exposed
horizontal overflow. The browser size assertion now checks rendered metrics.

`pnpm format` and `pnpm verify` passed: 1116 unit/integration tests, coverage
thresholds, build and quality checks; 608 browser tests passed, 10 skipped.
Chromium also verified tooltip visibility and top/bottom flipping with the
isolated probe in `output/`. Placement classes for all four directions are
covered by component tests. Manual screen-reader speech and physical touch were
not assessed. Earlier browser failures were corrected and reproduced in focused
Firefox checks before the final matrix.

Work was performed by the primary agent without delegation; model and reasoning
effort were not exposed by the runtime. Next stages: 347 and 348.
