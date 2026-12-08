# 381 — Сгруппировать регрессии MDX и правил публикации

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived at user request; verification incomplete)

Обе регрессии используют один MDX-компилятор и загрузчик TypeScript.

## Scope

- Перенести обе регрессии и их помощники в scripts/content/.
- Упростить выбор локального пути в moduleURL, сохранив порядок алиасов, cache
  key и привязку к fixture root.
- Сохранить production-компилятор и набор допустимых и отклоняемых fixtures.

## Execution

- [ ] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [ ] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: package.json, scripts/README.md, только импорты компилятора и
      contentPaths.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

## Acceptance

- [ ] Обе команды проходят через новые точки запуска.
- [ ] Проверки используют прежние источники fixtures и правила публикации.

## Входные файлы

- `scripts/testContentBlockFixtures.mjs`
- `scripts/testPublicationPolicy.mjs`
- `scripts/lib/compileMdx.mjs`
- `scripts/lib/importTypescript.mjs`

Объём исходных скриптов: 583 строк. Порядок чтения и лимит контекста указаны в
[плане](../../../../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- pnpm test:content-blocks
- pnpm test:publication-policy

## Handoff

Заполнить при исполнении.

### Execution evidence

- The primary agent implemented and reviewed the changes sequentially, without
  delegation. Both regression scripts and their shared helpers moved to
  `scripts/content/`; package commands and script documentation were updated.
- `pnpm format`, `pnpm.cmd test:content-blocks`,
  `pnpm.cmd test:publication-policy`, and `pnpm.cmd test:content-catalog` passed.
- `pnpm.cmd verify` passed through coverage and build, then `verify:quality`
  failed because six service pages lacked the expected high-priority eager lead
  image. E2E did not run. Full verification remains incomplete.
- `.codex/TASKS.md` was not updated because the workspace protects `.codex`.
