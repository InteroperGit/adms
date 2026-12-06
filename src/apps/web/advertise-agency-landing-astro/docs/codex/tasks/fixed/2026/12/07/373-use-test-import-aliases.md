# 373 — Перевести импорты Vitest и Playwright на алиасы

- **Исполнитель:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Тестер:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Ревьюер:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

Выполнить после задачи 371.

## Scope

- Использовать `@/…` для импортов из `src/` и `@site-data/…` для
  версионированных фикстур из `tests/fixtures/content/`.
- Использовать `@tests/…` для импортов с `../`, ведущих к хелперам и
  другим тестовым модулям в `tests/`. Сохранить короткие `./…`.
- Включить тесты рядом с исходниками, проверки типов, а также спеки и
  хелперы Playwright. Node-скрипты сохраняют текущие правила импорта.

## Execution

- [ ] Прочитать правила workflow, стиля, тестирования и приёмки. Применить
      ponytail. Для браузерных проверок применить playwright. Этапы
      выполняет один агент последовательно с настройками ролей из заголовка.
- [ ] Настроить `@tests/*` для `./tests/*` в корневом `tsconfig.json`
      и `@tests` для `tests/` в Vitest. Для Playwright использовать
      `paths` из корневого `tsconfig.json`.
- [ ] Убрать повторный блок `paths` из `tsconfig.type-contracts.json`,
      чтобы проверки типов наследовали те же алиасы.
- [ ] Заменить подходящие пути. Во вложенных спеках Playwright заменить,
      например, `../../fixtures` на `@tests/e2e/fixtures`.
- [ ] Сверить пути к прежним модулям, проверить diff и запустить
      `pnpm format` перед проверками.

## Acceptance

- [ ] Vitest и Playwright загружают тестовые модули через `@tests/…`.
      Импорты контентных фикстур разрешаются в прежние файлы.
- [ ] `pnpm exec playwright test --list` загружает все спеки.
- [ ] `pnpm verify` проходит, включая Vitest, проверку типов и E2E
      во всех настроенных браузерных проектах.

## Handoff

- Alias configuration and test imports updated; `pnpm format` passed.
- `pnpm exec playwright test --list` passed: 687 tests in 35 files.
- `pnpm verify` failed in `tests/integration/shellHomeLegal.test.ts`: the
  route inventory expects relative paths, but the aliased glob returns
  `/src/pages/` paths. Fix the expectation and rerun verification; build and
  browser checks did not run. Review remains pending.
- Focused Vitest checks passed: ActionRail and CookieBanner, 17 tests.
- `.codex/TASKS.md` is sandbox-protected and still points to backlog.

- Archived at user request with verification and review incomplete.
