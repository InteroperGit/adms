# 362. Перенести декларации ECharts к загрузчику графиков

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Хранить декларации рядом с `src/scripts/chartRuntime.ts`.
- Сохранить динамическую загрузку графиков.
- Сохранить форматы данных и поведение страниц.

## Execution

- [x] Перед реализацией прочитать [правила проекта](../../../../../rules/index.md)
  и применить `ponytail`. Выполнить роли из шапки последовательно,
  без делегирования.
- [x] Перенести `src/types/echarts.d.ts` в `src/scripts/echarts.d.ts`.
- [x] Сохранить объявления модулей `bar`, `line` и `pie`.
- [x] Запустить `pnpm test src/scripts/chartRuntime.test.ts` и `pnpm check`.
- [x] Проверить форматирование, линт и типы командами
  `pnpm format:check`, `pnpm lint` и `pnpm check`. Переиспользовать
  результаты тех же команд, если их входы не изменились.
- [x] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [x] Проверка Astro видит объявления по новому пути.
- [x] Тесты загрузчика графиков проходят.

## Handoff

При выполнении записать изменённые файлы, фактические модели и reasoning,
команды и результаты проверок, ограничения и оставшиеся действия.


Implementation: moved `src/types/echarts.d.ts` to `src/scripts/echarts.d.ts`; declarations and dynamic imports are unchanged. Executor, tester and reviewer: primary agent, sequential; actual model and reasoning not exposed. No delegation.

Checks: `pnpm.cmd format`, `pnpm.cmd test src/scripts/chartRuntime.test.ts` (17 passed), `pnpm.cmd check` (0 diagnostics), `pnpm.cmd format:check` and `pnpm.cmd lint` passed. Reviewed the declaration move and references. The PowerShell pnpm shim was blocked by execution policy; the cmd launcher succeeded.

Remaining: update the protected `.codex/TASKS.md` index when access is available. Archived at user request.
