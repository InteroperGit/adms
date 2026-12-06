# 372 — Перевести импорты исходников на @/

- **Исполнитель:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Тестер:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Ревьюер:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Использовать существующий `@/` для импортов и реэкспортов с `../`,
  которые ведут в `src/` и обрабатываются Astro/Vite.
- Сохранить `./…` для соседних модулей и относительные импорты в модулях,
  которые загружает напрямую Node.js.
- Ограничить изменения ссылками на модули в коде приложения. Пути в
  `new URL()`, `import.meta.glob()`, CSS и публичных URL вне задачи.

## Execution

- [ ] Прочитать правила workflow, стиля, архитектуры и приёмки. Применить
      ponytail и astro-best-practices. Этапы выполняет один агент
      последовательно с настройками ролей из заголовка.
- [x] Найти подходящие импорты и реэкспорты в `src/`. Проверить точки
      входа и зависимости модулей, которые напрямую загружает Node.js.
- [x] Заменить пути на `@/…` и сверить, что каждый путь ведёт к прежнему
      модулю. Проверить итоговый diff.
- [x] Запустить `pnpm format` перед проверками.

## Acceptance

- [x] В исходниках, которые обрабатывает Astro/Vite, подходящие
      ссылки с `../` используют `@/`.
- [ ] `pnpm check` и `pnpm verify` проходят.

## Handoff

- Archived at the user's request with the remaining checks recorded below.

- Compared all 71 changed imports in 39 files with `HEAD`; each resolves
  to its original path. Reviewed the source diff.

- Converted eligible application imports to `@/`. Node-loaded `.mjs` modules
  and test imports remain unchanged. A source scan found no eligible remaining
  parent-relative imports; `git diff --check` passed.
- `pnpm format` and `pnpm check` passed. `pnpm verify` failed at coverage:
  1,203 tests passed and two timed out after 5 seconds in
  `src/content/site.test.ts` and `src/content/sections/aboutMedia.test.ts`.
  A focused rerun of both files passed all six tests. Coverage verification,
  build, quality and browser gates remain outstanding.
- `.codex/TASKS.md` remains stale because it is read-only in this sandbox.
