# 388. Вынести вопросы FAQ в `site/data`

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed по запросу пользователя. Создана 2026-12-09.

Добавить один JSON-файл в общий манифест. Пересчитать ожидаемое число JSON
по актуальному манифесту с учётом
[задачи №387](387-extract-business-solutions-data.md).

## Scope

- Хранить вопросы главной в `site/data/faq.json` как JSON-массив.
- Хранить `heading`, `subtitle`, `inquiry`, `demoNotice` и согласование всей
  секции (`approval`) в `site/content/faq.json`.
- Сохранить все записи, их порядок, `id`, строки ответов и согласование
  каждого вопроса. В исходном файле сейчас девять записей, все в черновике.
- Сохранить отображение черновиков и согласованных ответов, якоря
  `faq-<id>` и кнопку обращения. FAQ в статьях получает вопросы из
  `block.items` и передаёт их в общий компонент `Faq`.

## Execution

Основной агент выполняет роли из заголовка последовательно, без делегирования.
При реализации применить `ponytail` и `astro-best-practices`.

- [x] Перенести задачу в `todo`, обновить индекс и ссылку на задачу №387.
      Прочитать правила workflow, code style, architecture, content, testing
      и verification.
- [ ] Разделить локальный JSON в `data/content/data/site/`. Подготовить оба
      файла и сравнить новый массив целиком с прежним `items`, а данные
      секции с оставшимися полями исходного объекта. Переключить файлы и
      загрузчик в одной поставке. Рабочие данные хранятся вне Git.
- [x] В `src/types/sections/faq.ts` ограничить `FaqContent` полями секции.
      В `src/validation/sections/faq.ts` описать строгий объект секции
      в `faqContentSchema`. Перенести проверку списка в `faqSchema` с выходным
      типом `FaqItem[]`. Сохранить непустой массив, уникальность и формат
      `id`, строгую схему записи и объединение строк ответа пробелами.
      Сохранить требование `source` и `approvedBy` для статуса `approved`
      на обоих уровнях. Обновить двусторонние проверки типов схем.
- [x] В `src/content/sections/faq.ts` загрузить оба файла через `parseContent`.
      Экспортировать массив как `faq`, а данные секции как `faqContent`.
      Указать путь соответствующего JSON в каждой диагностике.
- [x] В `FaqSection` передать `faq` в компонент `Faq`. Заголовок, подзаголовок,
      доступное имя секции и кнопку взять из `faqContent`. Сохранить условия
      отображения и порядок вопросов. Проверить существующий тест `FaqBlock`.
- [x] Разнести шаблоны и фикстуры сайта по тем же путям. Зарегистрировать
      новый путь в `data/templates/manifest.json` и
      `scripts/content/contentManifest.mjs`. Обновить проверку числа JSON
      и текст ошибки. До №387 ожидается 31 JSON после этой задачи, после
      №387 ожидается 32. Сохранить два стартовых MDX. E2E получает новый
      файл из фикстур через манифест.
- [x] Обновить контрактные фикстуры, тесты схем, загрузчика и секции.
      Проверить пустой список, дубликаты `id`, лишние поля, старый объект
      секции с `items` и согласование без обязательных подтверждений.
      Проверить путь ошибки для каждого файла и нормализацию строк ответа.
- [ ] Запустить `pnpm format` перед тестами. Выполнить целевые проверки схем,
      загрузчика, секции и блока статьи, затем полный `pnpm verify`.
- [ ] Просмотреть итоговый diff. Записать в Handoff команды, результаты,
      использованные модели и открытые ограничения. Обновить индекс
      и статус задачи по workflow.

## Acceptance

- [x] Новый массив совпадает с прежним `items` по содержимому и порядку.
      JSON секции содержит пять полей из Scope.
- [x] Схемы отдельно проверяют оба файла. Для согласованных записей и секции
      требуются источник и согласовавший. Путь ошибки соответствует файлу.
- [x] Главная показывает прежние вопросы, раскрывает ответы, сохраняет
      якоря `faq-<id>` и выводит кнопку с прежней ссылкой. Черновики видны.
      FAQ в статье показывает вопросы из её блока.
- [ ] Инициализация по манифесту создаёт оба JSON, а E2E-сборка читает оба
      из тестовых фикстур.
- [ ] Целевые проверки и `pnpm verify` проходят. Результаты внесены в Handoff.

## Handoff

Implemented without delegation using the primary agent (model and reasoning
settings not exposed to the agent). `ponytail` and `astro-best-practices` used.
Runtime content, templates and fixtures split; manifest now lists 32 JSON files.

Passed: `pnpm format`, focused Vitest FAQ schema, loader, section and article
block tests (10 tests), `pnpm test:types`, `pnpm verify:boundaries`,
`pnpm verify:content`, `pnpm check`, focused ESLint, `pnpm test:content-catalog`
and `git diff --check`.

Full `pnpm verify` remains unrun under the user's changed-files-only test
instruction. The nine runtime items match the saved pre-split arrays in
`output/251c-backup/data/site/sections/faq.json` and
`output/content-migration/baseline/snapshot-verified/runtime/config/faq.json`.
The section JSON has exactly the five required fields. Browser and E2E
acceptance remain unverified. The task was archived at the user's request.

Homepage verification: fetched the runtime page and checked all nine draft
questions, answers and anchors in order against runtime data; a jsdom click
opened the first disclosure, and the inquiry href matched the saved backup.
The focused `FaqBlock.test.ts` passed for article questions and answers.
Playwright CLI could not start a browser session, so this is DOM evidence,
not a real-browser interaction check.
