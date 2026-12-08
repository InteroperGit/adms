# 382 — Сгруппировать общие проверки и безопасную очистку

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived on request; verification incomplete)

Проверка кодировки и очистка вычисляют корень относительно своих модулей.

## Scope

- Перенести семь модулей проверок и их тестов в scripts/checks/.
- Перенести cleanTemp и его тест в scripts/maintenance/.
- Сохранить порядок и остановку при ошибке в verify.mjs.
- Сохранить Git-режим проверки кодировки и все защиты очистки.

## Execution

- [ ] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [ ] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: package.json, scripts/README.md и временное Git-дерево в
      verifyEncoding.test.mjs.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

## Acceptance

- [ ] Кодировка проверяется для изменённых и явно переданных файлов.
- [ ] Очистка проходит тесты dry-run, apply и защитных сценариев.
- [ ] Порог покрытия проверяется через pnpm verify:coverage по отчёту
      test:coverage.

## Входные файлы

- `scripts/verify.mjs`
- `scripts/verifyEncoding.mjs`
- `scripts/verifyEncoding.test.mjs`
- `scripts/verifyAstroStyles.mjs`
- `scripts/verifyAstroStyles.test.mjs`
- `scripts/checkComponentTests.mjs`
- `scripts/verifyCoverageThresholds.mjs`
- `scripts/cleanTemp.mjs`
- `scripts/cleanTemp.test.mjs`

Объём исходных скриптов: 727 строк. Порядок чтения и лимит контекста указаны в
[плане](../../../../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- node --test scripts/checks/verifyEncoding.test.mjs
- pnpm verify:encoding
- pnpm verify:css
- pnpm verify:component-tests
- pnpm test:clean-temp

## Handoff

Заполнить при исполнении.
