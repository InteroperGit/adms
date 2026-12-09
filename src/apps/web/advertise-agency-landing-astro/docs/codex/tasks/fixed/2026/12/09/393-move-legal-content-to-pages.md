# 393. Перенести юридические документы в `site/content/pages/legal/`

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — backlog. Создана 2026-12-09.

## Scope

- Перенести `privacyPolicy.json` и `termsOfUse.json` из `site/content/legal/`
  в `site/content/pages/legal/` в рабочих данных, шаблонах и фикстурах.
- Сохранить содержимое документов, схему, экспорты загрузчика и публичные
  адреса `/privacy-policy` и `/terms-of-use`.

## Execution

Основной агент выполняет роли из заголовка последовательно. При реализации
применить `ponytail`.

- [x] Перенести задачу в `todo` и обновить индекс. Прочитать правила workflow,
      code style, content, testing и verification.
- [x] Переместить оба файла в деревьях `data/content/data/`, `data/templates/`
      и `tests/fixtures/content/`. Сверить содержимое до и после переноса
      в каждом дереве. Переключить рабочие файлы и загрузчик в одной поставке.
- [x] Обновить импорты и пути диагностики в `src/content/common/legal.ts`.
      Обновить импорты в тестах загрузчика и юридической схемы.
- [x] Обновить `path` и `output` в `data/templates/manifest.json` и допустимые
      пути в `scripts/content/contentManifest.mjs`. Сохранить число файлов.
- [x] Запустить тесты загрузчика и схемы, `pnpm test:content-catalog` и
      `pnpm verify`. Проверить обе публичные страницы после сборки.
- [x] Сверить diff и критерии приёмки. Записать команды, результаты и модели
      в Handoff. Обновить статус задачи и индекс по workflow.

## Acceptance

- [x] В каждом дереве оба документа находятся в `site/content/pages/legal/`
      и совпадают с исходными файлами. Старые пути исключены из манифеста.
- [x] Инициализация из шаблонов и подготовка данных CI создают оба файла
      по новым путям. Ошибки валидации указывают на новые пути.
- [x] `/privacy-policy` и `/terms-of-use` показывают прежние документы.
      Целевые тесты, `pnpm test:content-catalog` и `pnpm verify` проходят.

## Handoff

Заполнить при исполнении.
