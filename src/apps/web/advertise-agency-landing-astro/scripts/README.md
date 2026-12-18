# Scripts

Поддерживаемые скрипты проекта и их назначение. Команды запуска из package
scripts см. в `package.json`.

## Проверки и служебные команды

- `checks/checkComponentTests.mjs` — проверяет расположение тестов компонентов.
- `maintenance/cleanTemp.mjs` — показывает временные файлы для очистки;
  `--apply` применяет очистку, `--all` добавляет каталог `output/`.
- `maintenance/cleanTemp.test.mjs` — тесты безопасной очистки временных файлов.
- `checks/verifyBuiltQuality.mjs` — проверяет качество HTML после сборки.
- `content/verifyContentBoundaries.mjs` — проверяет границы runtime-контента,
  шаблонов и исходников.
- `content/verifyContentInvariants.mjs` — проверяет инварианты JSON в
  runtime-каталоге; в CI путь задаёт `CI_CONTENT_ROOT`.
- `checks/verifyCoverageThresholds.mjs` — проверяет пороги покрытия по отчёту
  Vitest.
- `checks/verifyExternalAssets.mjs` — проверяет доступность внешних медиа и
  стилей.
- `checks/verifyReleaseMetadata.mjs` — проверяет production URL и
  SEO-метаданные.

## Контент

- `content/generateContentCatalog.mjs` — генерирует базовый runtime-контент из
  шаблонов.
- `content/prepareCiContent.mjs` — помещает manifest-driven fixtures в пустой
  `output/ci-content`, не затрагивая авторский runtime.
- `content/testContentBlockFixtures.mjs` — проверяет допустимые и отклоняемые
  fixtures блоков контента.
- `content/testContentCatalog.mjs` — проверяет генерацию каталога контента.
- `content/testPublicationPolicy.mjs` — проверяет правила публикации контентных
  блоков и проектов.

## E2E

- `e2e/e2eConfig.mjs` — конфигурация Astro с отдельными путями сборки и тестовым
  источником контента.
- `e2e/e2eServer.mjs` — готовит тестовые данные, собирает сайт и запускает
  preview для Playwright.

## Вспомогательные модули

- `content/compileMdxFixture.mjs` — компилирует MDX через production-процессор
  контента для регрессионных проверок.
- `content/importTypescript.mjs` — загружает TypeScript-контракты в Node-тестах.
