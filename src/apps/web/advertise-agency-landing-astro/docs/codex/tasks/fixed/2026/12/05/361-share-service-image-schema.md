# 361. Объединить схемы изображений услуг и цен

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived at user request; verification pending)

## Scope

- Использовать одну схему для изображения типа `ServiceImage`.
- Сохранить допустимый ввод и правила публикации услуг и цен.
- Сохранить форматы данных и поведение страниц.

## Execution

- [ ] Перед реализацией прочитать [правила проекта](../../../../../rules/index.md)
  и применить `ponytail`. Выполнить роли из шапки последовательно,
  без делегирования.
- [ ] Вынести общую схему `serviceImageSchema` и схему координат в
  `src/validation/serviceImage.ts`. Подключить её в валидаторах услуг и цен.
- [ ] Сохранить проверку соответствия вывода схемы типу `ServiceImage`.
- [ ] Запустить `pnpm test src/validation/services.test.ts`,
  `pnpm test src/validation/pricing.test.ts` и `pnpm test:types`.
- [ ] Проверить форматирование, линт и типы командами
  `pnpm format:check`, `pnpm lint` и `pnpm check`. Переиспользовать
  результаты тех же команд, если их входы не изменились.
- [ ] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [ ] В обоих валидаторах используется одна схема изображения.
- [ ] Неизвестные поля отклоняются, координаты обязательны и ограничены
  диапазоном 0–100, а `null` принимается в прежних местах.
- [ ] Тесты сервисов, цен и соответствия типов проходят.

## Handoff

При выполнении записать изменённые файлы, фактические модели и reasoning,
команды и результаты проверок, ограничения и оставшиеся действия.

Archived at user request. Shared schema: `src/validation/serviceImage.ts`;
consumers: `src/validation/services.ts` and `src/validation/pricing.ts`.
Targeted tests: 20 passed. Type contracts, lint, Astro diagnostics, content
catalog, content blocks and publication policy checks passed. Full
`pnpm verify` is still running (E2E); final result is pending.
`.codex/TASKS.md` could not be updated because the sandbox denies writes.
