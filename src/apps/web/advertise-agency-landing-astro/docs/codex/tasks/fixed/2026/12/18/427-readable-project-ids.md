# 427 — Перевести Project.id на читаемые строки

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

Status: todo

Created: 2026-12-18T17:41:15+03:00

## Status history

- 2026-12-18T17:41:15+03:00 — backlog
- 2026-12-18T18:29:33+03:00 — todo

## Scope

- Хранить `Project.id` как постоянную читаемую строку. Присваивать ID
  явно и сохранять его при изменении заголовка, клиента или категории.
- Использовать один ID в каталоге, ключе MDX-статьи, её frontmatter,
  маршруте проекта, ссылках на проект и контексте заявки.
- Перевести 27 текущих записей по таблице миграции.
- Сохранить порядок каталога, состав страниц, статусы, категории и тексты.
- Сохранить существующие пути медиафайлов, URL услуг и маршруты пагинации.
- Сохранить правила видимости, индексации и доступности форм.
- Поддержать подтверждённые старые публичные адреса при наличии доступной
  новой страницы.
- Хранить runtime-контент в `data/content/`, синтетические данные в
  `tests/fixtures/content/`, типы, схемы и загрузчики в `src/`.

## Execution

План ролей следует [правилам рабочего процесса](../../rules/workflow.md).
Выполнение и интеграция закреплены за основным исполнителем. Участие отдельных
агентов не запланировано. При постановке задачи применены Grilling, Ponytail
и STE80 Humanizer. При изменении Astro-коллекции и маршрутов сверить
актуальные API через Context7 и использовать Astro Best Practices по
применимости. Для браузерных проверок применять Playwright.

- [x] Перенести задачу в `todo`, записать время и обновить индекс задач.
      Прочитать [правила проекта](../../rules/index.md) по маршруту
      для контента, архитектуры, тестов и форм. Применить правила выпуска,
      если понадобится менять конфигурацию хостинга.
- [x] Сверить таблицу с текущим runtime-каталогом. Сохранить копии
      runtime JSON и MDX для отката. Применять изменения кода и контента
      вместе. При откате восстановить соответствующие версии обоих.
- [x] Обновить контракт, схемы, загрузчик, страницы и контекст формы
      по списку файлов ниже.
- [x] Мигрировать JSON, MDX и проектные ссылки по таблице. Проверить
      упоминания числовых ID в атрибуции, карточках и примерах цен.
- [ ] Сверить последнюю опубликованную сборку или sitemap со старыми
      числовыми адресами. Если найдены публичные страницы с доступными
      новыми адресами, зафиксировать полный путь к реальной конфигурации
      хостинга и настроить для этих пар постоянный редирект 301 или 308.
- [x] Обновить синтетические фикстуры, инструменты и тесты. Проверить,
      что ни одна тестовая публикация не попадает в runtime-контент.
- [x] Выполнить `pnpm format` и `pnpm format:content` до запуска тестов.
      Запустить адресные проверки схемы, загрузчика, ссылок, sitemap
      и формы по затронутым файлам.
- [x] Запустить `pnpm format:content:check`, `pnpm test:content-catalog`,
      `pnpm test:content-blocks` и `pnpm test:publication-policy`.
- [x] Проверить полный diff кода, фикстур и runtime-контента. Выполнить
      `pnpm verify` по [правилам приёмки](../../rules/verification.md).
- [ ] Записать результаты, выявленные ограничения, фактические роли и
      оставшиеся действия в Handoff. После приёмки архивировать задачу и
      обновить индекс.

## Контракт и потребители

Формат ID `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, до 100 символов.
Значение `page` зарезервировано для маршрутов каталога. Применить правила
к черновикам и опубликованным записям. Использовать прямое сравнение
`record.id`, `article.entry`, ключа записи коллекции и `entry.data.projectId`.
Отсутствующий MDX или несовпадение должны прерывать загрузку. Явный
`format: "json"` по-прежнему нормализуется в тот же тип `Article`.

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\projects.ts`
  Заменить `id: number` на `id: string`. Описать стабильность ID.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.ts`
  Проверять формат ID записи, поля `article.entry` для MDX и поля `projectId` во frontmatter. Проверять уникальность в обоих массивах проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\core\shared.ts`
  Переиспользовать `uniqueValues` в схемах проектов. Сверить, что числовая `uniqueIds` продолжает обслуживать остальные домены.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.ts`
  Сверять строковые значения напрямую. Сообщать ID в ошибках отсутствующей или несовпадающей статьи. Сохранить обработку явного JSON-формата.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.ts`
  Проверить применение схемы frontmatter и ключи коллекции `projectArticles`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\[id].astro`
  Передавать `project.id` напрямую в `params.id` и контекст статьи. Сохранить условия генерации и настройки индексации.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\businessSolutions.ts`
  Применить формат строкового ID к атрибуции и обновить проверку внутреннего URL проекта с учётом нормализации и допустимых `null`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\businessSolutions.ts`
  Сверить описание поля `projectId: string/null` с новым контрактом.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\catalogCards.ts`
  Проверить разрешение ID и обработку неизвестных и недоступных проектов. Проверить все виды карточек, которые используют общее сопоставление.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.astro`
  Сопоставлять строки напрямую в ветке проектов и сохранять порядок `recordIds`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCard.astro`
  Проверить ссылки и DOM-идентификаторы заголовков карточек.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro`
  Проверить исходный порядок записей, фильтрацию и разбивку на страницы.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\page\[page].astro`
  Проверить числовые маршруты страниц каталога.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.ts`
  Проверить формирование URL индексируемых проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\sitemap.xml.ts`
  Проверить состав sitemap и новые адреса индексируемых проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\pricing.ts`
  Проверить ссылки примеров цен по списку опубликованных URL.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\forms\articleContext.ts`
  Связать тип `projectId` с `Project["id"]`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\forms\led-letters\LedLettersForm.astro`
  Обновить тип пропа и передавать строку в скрытое поле `projectId`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\OrderFormBlock.astro`
  Проверить передачу ID из доверенного контекста и условия доступности формы.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\server\inquiryPayload.ts`
  Проверить строковый список допустимых ID и отклонение неизвестных значений. При внешней конфигурации списка включить её обновление в выпуск.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\businessSolutions.json`
  Проверить атрибуцию. На момент постановки задачи все `attribution.projectId` равны `null`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\data\businessSolutions.json`
  Проверить атрибуцию и обновить заполненные ссылки на мигрируемые проекты при наличии.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\businessSolutions.json`
  Проверить атрибуцию и обновить заполненные ссылки на синтетические проекты при наличии.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\docs\codex\rules\code-style.md`
  При реализации уточнить правило об имени фикстуры проекта `1` после её переименования. Сохранить соглашения для остального контента.

## Таблица миграции runtime-контента

Изменить строковые `id` и `article.entry` каждой записи в
`D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\projects.json`.
В каждом указанном MDX записать строковый `projectId`. Переименовать файл
в той же директории в `<новый ID>.mdx`. В текущей копии все 27 записей имеют
статус `draft`.

| Старый ID | Новый ID | Полный путь исходного MDX |
| --- | --- | --- |
| 1 | `shopping-center-entrance-lightbox` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\1.mdx` |
| 2 | `coffee-shop-led-letters` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\2.mdx` |
| 3 | `barbershop-neon-logo` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\3.mdx` |
| 4 | `demo-light-boxes-04` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\4.mdx` |
| 5 | `demo-led-letters-05` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\5.mdx` |
| 6 | `demo-neon-06` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\6.mdx` |
| 7 | `demo-stands-07` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\7.mdx` |
| 8 | `demo-signs-08` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\8.mdx` |
| 9 | `demo-dimensional-structures-09` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\9.mdx` |
| 10 | `demo-other-10` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\10.mdx` |
| 11 | `demo-light-boxes-11` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\11.mdx` |
| 12 | `demo-led-letters-12` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\12.mdx` |
| 13 | `demo-neon-13` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\13.mdx` |
| 14 | `demo-stands-14` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\14.mdx` |
| 15 | `demo-signs-15` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\15.mdx` |
| 16 | `demo-dimensional-structures-16` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\16.mdx` |
| 17 | `demo-other-17` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\17.mdx` |
| 18 | `demo-light-boxes-18` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\18.mdx` |
| 19 | `demo-led-letters-19` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\19.mdx` |
| 20 | `demo-neon-20` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\20.mdx` |
| 21 | `demo-stands-21` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\21.mdx` |
| 22 | `demo-signs-22` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\22.mdx` |
| 23 | `demo-dimensional-structures-23` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\23.mdx` |
| 24 | `demo-other-24` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\24.mdx` |
| 25 | `demo-light-boxes-25` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\25.mdx` |
| 26 | `demo-led-letters-26` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\26.mdx` |
| 27 | `demo-neon-27` | `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\projects\27.mdx` |

В `coffee-shop-led-letters.mdx` заменить значения `["1", "3"]` в
`CatalogCardsBlock` с `catalog: "project"` на
`["shopping-center-entrance-lightbox", "barbershop-neon-logo"]`.
Тот же файл содержит отдельный блок услуг. Сохранить его ID и существующие
адреса ресурсов `/media/articles/projects/<число>/...`.

## Фикстуры и инструменты

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\projects.json`
  Назначить синтетические ID `synthetic-project-1`, `synthetic-project-2` и далее. Сохранить формат, порядок и содержимое записей.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\projects\1.mdx`
  Переименовать в `synthetic-project-1.mdx` в той же директории и обновить frontmatter.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\e2e\e2eOverrides.json`
  Согласовать `publishedIds`, `nestedDemoId` и проектные `recordIds` со строковыми ID в фикстурах.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\project.json`
  Обновить ID базовой фикстуры.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\projects.ts`
  Обновить валидные примеры. Проверить отказ TypeScript для числового ID отдельно от проверки обязательности `article`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\schemaCompatibility.ts`
  Проверить соответствие типа и схемы в обе стороны.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\contentBlocks.ts`
  Обновить проектные `recordIds`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\articles\mdx\catalogCards.json`
  Обновить ожидаемые значения после компиляции MDX.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\articles\mdx\catalog-cards.mdx`
  Поставить те же ID в исходном блоке.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\helpers\fixtures.ts`
  Проверить строковый ID и переопределения в `buildProject()`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\e2e\prepareE2eContent.mjs`
  Выбирать проекты по синтетическим ID, включая проект, которому добавляются блоки. Сохранить сценарий вложенных демонстрационных данных.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\validateTemplateManifest.mjs`
  Обновить имя MDX-фикстуры.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testContentCatalog.mjs`
  Обновить ожидаемые пути исходного и скопированного MDX.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\compileMdxFixture.mjs`
  Передавать строковый ID в тестовом контексте компиляции.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testPublicationPolicy.mjs`
  Обновить frontmatter и контекст тестовых проектов. Сохранить отрицательные сценарии.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testContentBlockFixtures.mjs`
  Сверить ожидания компиляции с новыми ID.

## Модульные и интеграционные тесты

Обновить валидные входные данные с числовыми ID. Оставить числовые значения
в тестах отказа. Проверить дубликаты, границы формата, отсутствие MDX и
расхождение ключа коллекции, записи и frontmatter. Проверить JSON-статьи,
строковые ссылки в HTML и заявки с известным и неизвестным ID.

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\businessSolutions.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\pricing.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\forms\articleContext.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\catalogCards.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\pricing.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\contentPaths.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\sections\projects.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\_sitemap.xml.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\server\inquiryPayload.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCard.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectDetailHeader.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\projectCatalogRuntime.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\Catalog.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\CatalogGrid.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\catalogRuntime.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\ContentBlocks.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\OrderFormBlock.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\forms\led-letters\LedLettersForm.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\business-solutions\BusinessSolutionCard.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\pricing\PricingExample.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\projects\ProjectsSection.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\catalog.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\crawlerRoutes.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\inquiry.test.ts`

## Браузерные проверки

Обновить URL, селекторы `href` и ожидания sitemap. Сохранить сценарии
пагинации, фильтров, возврата в каталог, работы без JavaScript, галерей,
оглавления, адаптивности и ограничений публикации. Проверить открытие
проектной формы по новому URL и отсутствие `projectId` у формы услуги.

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\articleReveal.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\catalogCards.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\noJavascript.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\projectPublication.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\responsive.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\tableOfContents.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalog.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalogPagination.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\contentMedia.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\contentTable.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\inquiry\ledLetters.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\media\gallery.spec.ts`

## Acceptance

- [x] У всех 27 проектов уникальные ID из таблицы. У каждой MDX-записи
      совпадают `id`, `article.entry`, имя файла и `projectId`.
- [x] Схемы отклоняют число `42`, строку `"42"`, пустую строку, пробелы,
      заглавные буквы, кириллицу, слеши, двойные и крайние дефисы, `page`,
      значения длиннее 100 символов и дубликаты.
- [x] Поиск по проектным полям и ссылкам подтверждает, что оставшиеся
      числовые значения используются только там, где это ожидается.
      Медиа-адреса и номера страниц каталога продолжают работать.
- [x] В development все новые URL открывают соответствующие статьи.
      Порядок карточек и распределение по страницам совпадают с исходными.
      Фильтрация, возврат в каталог и галереи работают.
- [ ] В production черновики недоступны под обоими адресами.
      Sitemap включает новые пути только для индексируемых проектов.
      Для подтверждённых редиректов проверены код ответа и адрес назначения.
      Если редиректы не нужны, в Handoff зафиксирована проверка истории URL.
- [ ] Форма передаёт строковый `projectId`. Приёмник принимает доверенный
      ID, отклоняет неизвестный и сохраняет поведение формы услуги.
- [x] Проверки контента и компилятора проходят. `pnpm verify` проходит
      целиком, включая границы контента, типизацию, покрытие, сборку,
      проверку выходных файлов и полный набор Playwright.

## Handoff

Каталог и статьи 27 проектов переведены по таблице. Сверка с резервной копией
`output/427/rollback/` подтвердила сохранение порядка, остальных полей, текста
и медиа; копию использовать вместе с соответствующей версией кода при откате.
Время перехода в todo восстановлено по времени создания файла в этом каталоге.

Прошли `pnpm format`, `pnpm format:content`, `pnpm format:content:check`,
`pnpm test:content-catalog`, `pnpm test:content-blocks`,
`pnpm test:publication-policy` и адресные тесты схем, загрузчиков, sitemap,
форм и ценовых ссылок. После исправления устаревших ожиданий и числовой
проверки ссылок цен полный `pnpm verify` завершился успешно: Playwright —
761 пройденный тест, 10 пропущенных по настройкам набора. Сборка development
проверена для всех 27 адресов и порядка карточек на страницах каталога.

Изолированная production-сборка синтетического проекта подтверждает открытие
формы по `/projects/synthetic-project-1/` и передачу строкового `projectId`
в перехваченный локальный запрос. Браузерный тест формы услуги подтверждает
отсутствие `projectId`; проверки валидатора подтверждают приём доверенного ID
и отклонение неизвестного. Реальный приёмник пока не подключён.

Пользователь сообщил, что опубликованного адреса или sitemap и конфигурации
приёмника заявок пока нет. `.env.production` содержит только режим,
`PUBLIC_SITE_URL` не задан, локальный sitemap не подтверждает историю
развёрнутого сайта. До первого выпуска нужно сверить историю URL и при наличии
старых публичных страниц настроить редиректы в конфигурации хостинга. При
подключении приёмника нужно согласовать с ним список новых строковых ID.

Все действия выполнял основной агент Codex (GPT-6), без делегирования;
точный идентификатор модели и уровень reasoning в окружении не сообщены.
