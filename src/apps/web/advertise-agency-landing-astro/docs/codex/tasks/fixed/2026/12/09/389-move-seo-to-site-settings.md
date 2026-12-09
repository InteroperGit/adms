# 389. Перенести SEO-поля в корень `settings/site.json`

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed (archived at user request). Создана 2026-12-09.

## Scope

- Хранить общие `title` и `description` в корне `site/settings/site.json`
  рядом с `titleTemplate`.
- Убрать отдельный `site/content/seo.json` из рабочих данных, шаблонов,
  фикстур и манифеста.
- Сохранить значения полей, интерфейс `SiteConfig` и правила подстановки
  метаданных для страниц.

## Execution

Основной агент выполняет роли из заголовка последовательно, без делегирования.
При реализации применить `ponytail`.

- [ ] Перенести задачу в `todo` и обновить индекс. Прочитать правила workflow,
      code style, architecture, content, testing и verification.
- [ ] Перенести оба значения из рабочего `seo.json` в
      `data/content/data/site/settings/site.json`. Сравнить строки с исходным
      файлом и сохранить остальные настройки. Удалить исходный файл после
      сверки. Переключить данные и загрузчик в одной поставке.
- [ ] В `src/validation/site/site.ts` добавить обязательные строковые
      `title` и `description` в строгую `siteSettingsSchema`, сохранив
      действующие ограничения. Удалить отдельный вход `seo` и его схему.
      Собирать `SiteConfig` с прежними полями через `settings`.
- [ ] В `src/content/site.ts` убрать импорт и разбор отдельного SEO-файла.
      Сохранить разбор `settings/site.json` через `parseContent`, чтобы
      ошибка в любом из новых полей указывала на путь файла настроек.
- [ ] Объединить JSON в шаблонах и фикстурах сайта. Удалить старый путь
      из `data/templates/manifest.json` и списка разрешённых путей в
      `scripts/content/contentManifest.mjs`. Уменьшить ожидаемое число JSON
      на один от актуального состояния, включая изменения №387 и №388,
      если они уже внесены. Обновить текст ошибки и сохранить два MDX.
- [ ] Обновить тесты настроек и загрузчика. Проверить отсутствие каждого
      поля, неверные типы и сохранение исходных значений в `site.title`
      и `site.description`. Проверить, что диагностика ссылается на
      `settings/site.json`.
- [ ] Запустить `pnpm format`. Выполнить целевые тесты схем и загрузчика,
      интеграционные проверки HTML-метаданных и `pnpm test:content-catalog`.
      После ревью запустить полный `pnpm verify`.
- [ ] Сверить итоговый diff и критерии приёмки. Записать в Handoff команды,
      результаты, использованные модели и открытые ограничения. Обновить
      статус задачи и индекс по workflow.

## Acceptance

- [ ] В корне `site/settings/site.json` есть исходные `title` и
      `description`. Загрузчик возвращает эти значения в `SiteConfig`.
- [ ] Схема отклоняет пропущенные поля и неверные типы. В диагностике
      указан путь `settings/site.json`.
- [ ] На главной действуют общие метаданные. На странице с собственными
      метаданными применяются её значения и существующий `titleTemplate`.
      Проверки охватывают `<title>`, `meta description` и Open Graph.
- [ ] Инициализация по манифесту создаёт `settings/site.json` с обоими полями.
      В манифесте отсутствует `site/content/seo.json`.
- [ ] Целевые проверки и `pnpm verify` проходят. Результаты внесены в Handoff.

## Handoff

SEO fields were moved to site settings in runtime data, templates, and fixtures.
The loader and schema use those fields, and the manifest no longer lists seo.json.

`pnpm format` passed. The changed test files passed: 11 tests via
`pnpm exec vitest run src/validation/site/site.test.ts src/content/site.test.ts`.
The user limited tests to changed files. HTML metadata, content catalog, and
`pnpm verify` remain unverified. The task was archived at the user's request.
The task index remains stale because `.codex/` is read-only in this workspace.
The primary agent performed the work sequentially without delegation.
