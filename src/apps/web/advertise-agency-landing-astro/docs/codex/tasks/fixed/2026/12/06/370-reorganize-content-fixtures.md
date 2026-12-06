# 370 — Реорганизовать контентные фикстуры

- **Исполнитель:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Тестер:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Ревьюер:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Сделать проверку политики публикации независимой от локального контента.
- Исправить контент по умолчанию в тестовом генераторе проекта.
- Убрать тестовую коллекцию MDX из конфигурации Astro.
- Сгруппировать фикстуры по назначению и удалить подтверждённые дубликаты.
- Сохранить пути в `site/` и `type-contracts/`, включая ID и слаги статей.
- Сохранить рабочий контент в `data/content/` и публичные контракты приложения.

## Execution

- [x] Прочитать правила workflow, стиля, контента, тестирования и приёмки.
      Применить ponytail и astro-best-practices. Этапы выполняет один агент
      последовательно с настройками ролей из заголовка.
- [x] Передать в `importTypescript.mjs` явный корень для `@site-data`.
      Использовать его во всём графе импортов и учитывать в ключе кеша.
      В `testPublicationPolicy.mjs` читать категории, проекты и услуги из
      версионированного `site/`. Переиспользовать прочитанные данные услуг.
- [x] Брать готовый абзац из фикстуры проекта в `buildProject()`. Сохранить
      клонирование и приоритет явных `overrides`. Добавить проверки схемы
      для `buildProject()` и сохранения явного `content: []`.
- [x] Удалить коллекцию `articleFixtures`, одноимённое свойство в
      `contentPaths.mjs` и копирование коллекции в `e2eServer.mjs`.
      Обновить тесты конфигурации и путей. Сохранить подготовку статей
      из `site/articles/` по манифесту.
- [x] Перенести в `articles/mdx/` файлы `minimal.mdx`, `project.mdx`,
      `service.mdx`, `catalog-cards.mdx`, `download.mdx`, `faq.mdx`
      и `link-card.mdx`. Положить рядом ожидаемые JSON `catalogCards.json`,
      `download.json`, `faq.json` и `linkCard.json`. Удалить заглушки
      `blockPolicy.mdx`, `galleryOne.mdx`, `galleryMany.mdx`,
      `publishedProject.mdx` и `publishedService.mdx`.
- [x] Перенести в `articles/blocks/` наборы `contentBlocks.json`,
      `contentBlocks.valid.json` и `contentBlocks.invalid.json` под именами
      `renderingBlocks.json`, `validBlocks.json` и `invalidBlocks.json`
      соответственно. Туда же перенести `contentBlockBoundaries.json`,
      `paragraphLinks.json` и `chartRuntime.json`.
- [x] Добавить позитивный случай `video` в `validBlocks.json`. Сохранить
      проверки компиляции четырёх пар MDX и JSON. Сверять типы из валидного
      набора и этих пар с вариантами `contentBlockSchema`. Убрать лишнюю
      проверку размера множества и привязку к `valid[0]` и `invalid[0]`.
      Проверять пути ошибок для дубликата ID, отсутствующей цели сноски
      и лишнего поля.
- [x] Перенести `publication.json` в `publication/blockApproval.json`.
      Вынести поля `publishedBlocks` и `demoBlocks` из `pageRoutes.json`
      в одноимённые JSON в `publication/`. Вынести поле `legal` в
      `legal/legalDocument.json`. Удалить `pageRoutes.json`.
- [x] Разложить верхнеуровневые записи `unitContracts.json` по JSON-файлам
      в `contracts/`. Имя файла соответствует ключу в camelCase. Перевести
      потребителей на прямые импорты. В тестах публикации услуг и цен
      использовать `buildFixture`. Удалить `buildContract` и исходный файл
      вместе с неиспользуемой записью `categories`.
- [x] Перенести `projectCatalogRuntime.json` в `catalog/`,
      `inquiryPayload.json` в `inquiries/` и `e2eOverrides.json` в `e2e/`.
- [x] Удалить корневой дубликат `projectCategories.json`. Импортировать данные
      в тесте реестра через `@site-data/site/data/projectCategories.json`.
      Сохранить тесты поиска, нормализации и отклонения неверных записей.
- [x] Обновить импорты и пути чтения. Удалить корневой `.gitkeep`.
      Распространить проверку имён JSON на весь `tests/fixtures/content/`.
- [x] Запустить `pnpm format`, затем три контентных скрипта и затронутые
      тесты Vitest. Проверить пути по диффу и поиску по репозиторию.
- [ ] Запустить `pnpm verify`, включая полный браузерный набор. Записать
      результаты проверок, ревью и актуальный статус задачи.

Все пути переносов указаны относительно `tests/fixtures/content/`.

## Acceptance

- [x] `pnpm test:publication-policy` проходит с `CONTENT_ROOT`, который
      указывает на отсутствующий каталог.
- [x] `buildProject()` проходит схему проекта и сохраняет явное `content: []`.
- [x] Тесты схемы и MDX покрывают все варианты блоков. Проверки конкретных
      ошибок подтверждают ожидаемые пути.
- [x] Фикстуры и потребители используют новые пути. Изменения значений
      ограничены исправлениями из Execution. Проверка границ проходит.
- [x] Обычная конфигурация Astro содержит только коллекции проектов и услуг.
      Сборка для E2E получает их статьи из `site/articles/` через манифест.
- [ ] Проходят `test:content-blocks`, `test:content-catalog`,
      `test:publication-policy` и `pnpm verify`.

Completion: 2026-12-06. Full browser acceptance waived by the user.

## Handoff

Аудит воспроизвёл `ENOENT` при запуске `test:publication-policy` с отсутствующим
`CONTENT_ROOT`. С локальным контентом скрипт прошёл. Также прошли 87 выбранных
тестов Vitest, `test:content-blocks`, `test:content-catalog`, `test:types` и
`verify:boundaries`.

Implementation and review were performed sequentially by the primary agent.
No work was delegated. Planned model routing was not executed as separate
model sessions; the active session's exact model ID/effort is unavailable.
Applied ponytail, astro-best-practices and STE80 Humanizer (S1/S2: short,
active sentences in this handoff).

Fixtures now live under articles/mdx, articles/blocks, publication, legal,
contracts, catalog, inquiries and e2e. Consumers import individual records.
The fixture-only collection and confirmed duplicate inputs were removed.
Runtime content, site fixture paths and type-contract fixtures were preserved.

Verified evidence:

- Three content scripts passed, including publication policy with
  CONTENT_ROOT=output/370/missing-content (an absent directory).
- The initial selected run passed 402 tests but exposed missed bracket-key
  imports and two timeouts. After fixing imports, nine focused files passed
  all 114 tests with --maxWorkers=2 and unchanged assertions/timeouts.
- Review compared split contracts and routes with their original Git values.
  The comparisons passed. No site or type-contract paths changed.
- A two-root module-import probe passed and confirmed cache isolation.
- Final verification first caught non-camelCase contract names, then a stale
  download fixture page import. Both were corrected.
- All non-browser gates passed: formatting, lint, boundaries, CSS, content,
  Astro diagnostics, type contracts, component-test placement, coverage,
  production build and generated-output quality. Vitest: 1,205 tests across
  227 files. Overall line coverage: 93.68%. Build quality: 39 routes.
- Chromium passed all 229 E2E tests. Firefox crashed under the restricted
  sandbox before page assertions; a standalone launch passed outside it.
- The elevated Firefox/WebKit run reached 213 passing Firefox tests without
  assertion failures. The user explicitly stopped testing on 2026-12-06,
  requested fixed status and an English commit message. Remaining Firefox
  tests and the WebKit matrix were not completed.
- The unchecked full-verification items above record this deliberate waiver.
  Full pnpm verify is not claimed as passing. No further tests were run.
- Task archived as fixed at the user's explicit request. No commit created.

Logs and one-off review probes are in ignored output/370/.
