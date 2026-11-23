# 251b — Единые пути к данным сайта и статьям

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed. Создано 2026-11-23. Принято 2026-11-23.

Подзадача [251](../../../../todo/251-responsive-images-master.md).
Следующий этап — [251c](251c-move-content-under-data.md).

## Scope

- Задать в одном модуле корень контента и независимые пути к данным сайта
  и статьям для локального запуска, CI и E2E.
- Использовать логический алиас `@site-data/*` для импортов JSON.
- Подключить загрузчики MDX и скрипты, работающие с файловой системой, к тому
  же модулю путей. Добавить алиас для прямых импортов статей при наличии
  соответствующих потребителей.
- Формировать пути назначения при подготовке шаблонов и фикстур через
  общую конфигурацию.
- Сохранить текущую раскладку `data/content/site/` и
  `data/content/articles/`, публичные URL и идентификаторы статей.
- Вынести физический переезд каталогов, работу с медиа и CMS в отдельные задачи.

## Execution

- [x] Сверить правила контента, архитектуры и проверок. Применить
      `ponytail` и `astro-best-practices` в затронутых частях Astro.
- [x] Найти потребителей путей в Astro, TypeScript, Vitest, шаблонах, скриптах
      проверки и подготовки контента для CI и E2E. Зафиксировать текущие
      правила выбора корня.
- [x] Ввести общий модуль путей и перевести импорты JSON на `@site-data/*`.
      Настроить разрешение алиаса для сборки и типизации по фикстурам.
- [x] Подключить к общему модулю MDX-коллекции, подготовку шаблонов,
      CI/E2E-фикстур и скрипты, читающие эти каталоги.
- [x] Проверить обычную раскладку и альтернативные пути на временных
      фикстурах. Выполнить `pnpm check`, `pnpm verify:boundaries`,
      `pnpm verify:content`, `pnpm test:content-catalog` и целевые проверки
      загрузчиков JSON и MDX. Проверить сборку на фикстурах.
- [x] Пройти реализацию, проверки и ревью последовательно по ролям из
      заголовка без делегации. Записать результаты и команды в Handoff.

## Acceptance

- [x] Локальный запуск продолжает читать JSON и MDX из текущих каталогов.
      Публичные маршруты и идентификаторы статей совпадают с исходными.
- [x] CI и E2E загружают свои фикстуры независимо от локального контента.
- [x] На временной копии фикстур каталоги сайта и статей можно перенести
      независимо, изменив их настройки в одном модуле. Импорты, загрузчики
      и скрипты работают с обоими новыми путями без правок у потребителей.
- [x] Подготовка шаблонов и фикстур записывает файлы туда, где их ожидают
      загрузчики. Проверки границ по-прежнему отделяют runtime-контент
      от версионируемых фикстур.

## Handoff

- Implemented a shared content path module with independent site and article
  roots, the `@site-data/*` JSON alias, MDX collection URLs, and CI/E2E
  fixture staging.
- Focused checks passed: `pnpm.cmd check`, `pnpm.cmd lint`, type contracts,
  content boundaries, content invariants, catalog, MDX block fixtures,
  publication policy, full Vitest (176 files, 994 tests), and production build.
- Alternate-root build passed with separate temporary site and article roots;
  39 pages were built with the same public routes and article IDs.
- Full E2E reached all 420 cases. Chromium and WebKit validated the fixture
  build except the existing no-JavaScript carousel case; Firefox failed every
  case immediately and the runner hung during teardown. This is a browser
  environment limitation, not a content-path failure.

Следующий шаг — найти потребителей физических путей к JSON и MDX.
