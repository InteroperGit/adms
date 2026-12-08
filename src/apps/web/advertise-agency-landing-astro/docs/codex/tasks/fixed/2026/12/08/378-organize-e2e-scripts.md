# 378 — Сгруппировать подготовку E2E и preview

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed at user request; verification remains incomplete

E2E-сервер дважды указывает путь к отдельной конфигурации Astro.

## Scope

- Сервер, конфигурация и её тест в scripts/e2e/.
- Build и preview используют один путь к конфигурации.
- Сохраняются изоляция fixture-сборки, восстановление файлов .astro и остановка
  preview.

## Execution

- [ ] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [ ] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: playwright.config.ts, astro.config.mjs, scripts/README.md.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

## Acceptance

- [ ] Полная матрица Playwright проходит через webServer.
- [ ] Fixture-сборка и preview используют выделенный порт и каталоги.

## Входные файлы

- `scripts/e2eServer.mjs`
- `scripts/e2eConfig.mjs`
- `scripts/e2eConfig.test.mjs`

Объём исходных скриптов: 320 строк. Порядок чтения и лимит контекста указаны в
[плане](../../../../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- node --test scripts/e2e/e2eConfig.test.mjs
- pnpm test:e2e

## Handoff

Moved the server, config and test to `scripts/e2e/`. Updated imports,
Playwright and documentation. Build and preview share the config path.

`pnpm format`, the config test and the Chromium network test passed. The first
focused browser attempt failed with connection refused after interrupting a
previous server. The retry passed. The full browser matrix remains unchecked at
the user's request. `pnpm verify` stopped on a failure in
`tests/integration/shellHomeLegal.test.ts` during coverage. The first full
Playwright run timed out starting its server while coverage ran concurrently.
Later verification gates were not run.

Archived at the user's request with the unchecked items above. Workspace
permissions prevent updating `.codex/TASKS.md`. The primary agent performed
the work without delegation. Its actual model and reasoning effort are not
available in the environment.
