# 379 — Сгруппировать генерацию контента и подготовку CI

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (?? ??????? ????????????)

Генератор принимает общий manifest, а CI требует утверждённый набор путей.

## Scope

- Перенести генератор, CI-подготовку, их общий тест и contentManifest в
  scripts/content/.
- Сохранить раздельные контракты двух валидаторов manifest.
- Сохранить проверки пустого назначения, ограничения путей и защиту
  runtime-данных.

## Execution

- [ ] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [ ] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: package.json, .github/workflows/quality.yml,
      data/templates/README.md, docs/codex/rules/release.md и импорт в
      verifyContentBoundaries.mjs.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

## Acceptance

- [ ] Генератор сохраняет поддержку допустимых пользовательских manifests.
- [ ] CI использует прежний набор fixtures и отказывает при непустом назначении.

## Входные файлы

- `scripts/generateContentCatalog.mjs`
- `scripts/prepareCiContent.mjs`
- `scripts/lib/contentManifest.mjs`
- `scripts/testContentCatalog.mjs`

Объём исходных скриптов: 685 строк. Порядок чтения и лимит контекста указаны в
[плане](../../../../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- pnpm test:content-catalog
- pnpm verify:boundaries

## Handoff

Заполнить при исполнении.
