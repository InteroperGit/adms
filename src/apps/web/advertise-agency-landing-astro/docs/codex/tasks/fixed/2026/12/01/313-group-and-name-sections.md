# 313 - Сгруппировать компоненты секций и унифицировать имена

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

Completed: 2026-12-01

## Scope

- Переместить каждый компонент верхнего уровня из `src/components/sections/` в отдельную подпапку секции вместе с colocated-тестом.
- Переименовать главные компоненты секций с суффиксом `Section`, включая уже сгруппированные секции.
- Обновить импорты, внутренние ссылки и тестовые пути без изменения поведения и публичных маршрутов.

## Execution

- [x] Прочитать правила проекта, ponytail и astro-best-practices; определить callers и затронутые тесты.
- [x] Переместить и переименовать компоненты и тесты.
- [x] Обновить импорты и проверить отсутствие старых путей/имён.
- [x] Запустить форматирование и focused checks.
- [x] Выполнить финальные проверки, просмотреть diff и заполнить handoff.

## Acceptance

- [x] В корне `src/components/sections/` не осталось файлов компонентов секций.
- [x] Главные компоненты секций имеют суффикс `Section`, а тесты colocated с ними.
- [x] `pnpm check`, component tests и boundary verification проходят.
- [x] Поведение страниц и импортов сохраняется.

## Handoff

Перемещены 12 главных компонентов секций и их тесты в feature-подкаталоги; имена получили суффикс `Section`. Обновлены `src/pages/index.astro`, `tests/integration/inquiry.test.ts`, внутренние импорты и colocated-тесты. `pnpm format`, `pnpm check`, `pnpm verify:component-tests` и `pnpm verify:boundaries` прошли. Полный Vitest каталога секций не выдал итоговый отчёт в текущей среде и не использован как успешное доказательство.



