# 395. Исправить расположение и шаблон `home.json`

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

Создана 2026-12-09.

## Scope

- Удалить лишний tracked-файл `data/templates/site/content/home.json`.
- Сохранить конфигурацию секций главной страницы в шаблоне
  `data/templates/site/settings/home.json`.
- Оставить runtime-файл `data/content/data/site/settings/home.json`
  без изменений.
- Не создавать новый домен `site/data` и не менять loader, типы или runtime
  API.

## Execution

Основной агент выполняет изменения и проверки последовательно. Применить
`ponytail` и правила content/verification.

- [x] Перенести задачу в `todo` и обновить `.codex/TASKS.md`.
- [x] Удалить `data/templates/site/content/home.json`.
- [x] Проверить, что `data/templates/site/settings/home.json` содержит
      шаблонную конфигурацию `sections` из 13 секций с текущим порядком,
      идентификаторами и настройками отображения.
- [x] Проверить, что `data/templates/manifest.json` содержит только путь
      `site/settings/home.json` для конфигурации главной страницы.
- [x] Выполнить `pnpm test:content-catalog` и `pnpm verify:boundaries`.
- [x] Выполнить `pnpm verify:content`, `pnpm format:check` и проверить diff.
- [x] Заполнить handoff результатами и обновить статус задачи.

## Acceptance

- [x] В `data/templates/site/content/` нет `home.json`.
- [x] Инициализация из шаблонов создаёт `site/settings/home.json` и не создаёт
      старый `site/content/home.json`.
- [x] Runtime `data/content/data/site/settings/home.json` не изменён.
- [x] Manifest, content boundary scan и content catalog проходят.
- [x] Изменения ограничены шаблоном, manifest при необходимости и task record.

## Handoff

Removed `data/templates/site/content/home.json` and retained the 13-section template at `data/templates/site/settings/home.json`. The runtime file `data/content/data/site/settings/home.json` is unchanged.

Passed: `pnpm.cmd test:content-catalog`, `pnpm.cmd verify:boundaries`, `pnpm.cmd verify:content`, `pnpm.cmd format`, and `pnpm.cmd format:check`.

The task index update could not be written because `.codex/TASKS.md` is protected by the workspace ACL.
