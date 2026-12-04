# 360. Объединить типы настроек главной

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Хранить семейство `Home*` в `src/types/home.ts`.
- Сохранить форму `homeSections` и правила `homeSchema`.
- Сохранить форматы данных и поведение страниц.

## Execution

- [x] Перед реализацией прочитать [правила проекта](../../rules/index.md)
  и применить `ponytail`. Выполнить роли из шапки последовательно,
  без делегирования.
- [x] Оставить `HomeContent` единственным типом объекта настроек.
- [x] Использовать `HomeContent` в `src/content/home.ts` и в проверке
  соответствия вывода `homeSchema` в `schemaOutputs.ts`.
- [x] Запустить `pnpm test src/validation/site.test.ts` и `pnpm test:types`.
- [x] Проверить форматирование, линт и типы командами
  `pnpm format:check`, `pnpm lint` и `pnpm check`. Переиспользовать
  результаты тех же команд, если их входы не изменились.
- [x] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [x] `HomeMetadata` удалён, а потребители `homeSections` получают прежний
  объект с массивом секций.
- [x] Проверка соответствия `homeSchema` и `HomeContent` проходит.

## Handoff

При выполнении записать изменённые файлы, фактические модели и reasoning,
команды и результаты проверок, ограничения и оставшиеся действия.



����������� handoff: �������� `src/types/home.ts`, `src/types/site.ts`, `src/content/home.ts` � �������� �����. `HomeMetadata` �����, `HomeContent` ���� ������ �����. �������� ������: `pnpm.cmd test src/validation/site.test.ts`, `pnpm.cmd test:types`, `pnpm.cmd lint`, `pnpm.cmd check`. `.codex/TASKS.md` ���������� ��� ������ � ������� ���������.

