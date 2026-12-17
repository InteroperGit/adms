# 425 — Унифицировать статус публикации проектов и услуг

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

Status: fixed

## Scope

- Использовать общий `PublicationStatus` со значениями `draft` и `published`
  для проекта, записи каталога услуг, статьи услуги и страницы услуг.
- Перевести текущие 27 проектов со статуса `demo` на `draft`.
- Показывать черновики проектов только при `SITE_MODE=development`.
- Сохранить маркировку `demo` блоков и медиа, а также правила её обработки.
- Сохранить числовые ID, порядок записей, пути к статьям и медиа.
- Продолжить использовать данные услуг в существующем формате.

## Execution

- [x] Переместить задачу в `todo`, обновить историю и индекс. Прочитать
      применимые правила по индексу, включая архитектуру, контент, тестирование,
      релиз и итоговую проверку. Применить `ponytail` и `astro-best-practices`.
      Работа по файлам связана общим контрактом. Планировать выполнение одним
      агентом с маршрутизацией по ролям из заголовка.
- [x] В `src/types/common/publicationStatus.ts` объявить доменный тип.
      В `src/validation/core/publicationStatus.ts` объявить общую строгую
      схему. Проверить двустороннее соответствие её выхода типу. Использовать
      схему в четырёх сущностях из Scope. Вывести `ContentBlockStatus` из
      `PublicationStatus | "demo"`. Переиспользовать расширенную схему
      в блоках и медиа раздела «О нас». Убрать повтор того же объединения
      строк из политики блоков. Сохранить её текущий режим проверки
      предпросмотра услуг.
- [x] Сначала снять локальную копию runtime-каталога вне Git и проверить
      входные статусы. Заменить только верхнеуровневые значения `demo`
      на `draft`, включая запись в стартовом шаблоне. Сверить данные
      до и после по ID и проверить, что единственное изменение у каждой
      мигрированной записи затрагивает поле `status`.
- [x] Передать валидированный `siteMode` в политику видимости проектов.
      В development возвращать проекты в редакционном порядке, включая
      черновики. В production возвращать только записи `published`.
      Загрузчик продолжает валидировать весь каталог и ссылки на MDX,
      включая скрытые записи. Требование непустой видимой статьи применять
      к `published`. Отдельно проверить прямой URL пустого черновика.
- [x] Использовать единый список видимых проектов в статической генерации,
      пагинации и карточках. Для preview черновика сохранить уведомление
      в заголовке и передать странице `noindex`, а формам
      `published: false`. Сохранить проверку вложенного `demo` для
      индексации и форм опубликованных проектов.
- [x] Проверить ссылки из статей. Черновая карточка доступна в preview,
      в production она скрывается как известная запись. Неизвестный ID
      по-прежнему вызывает ошибку. Проверку допустимости ссылок из
      опубликованных статей выполнять по production-видимости, чтобы
      development-показ черновика сам по себе не вызывал ошибку. Сохранить
      требование опубликованного проекта для ссылки из примера цены.
- [x] В релизной проверке получить сгенерированные страницы проектов из
      непосредственных числовых подкаталогов `dist/projects/`. Проверить
      canonical, Open Graph и описание для каждого найденного `index.html`.
      Дополнительно проверить существование страниц проектов из sitemap.
      Допустить пустой набор страниц проектов. Сохранить действующие
      проверки главной, правовых страниц и услуг.
- [x] Обновить синтетические фикстуры. Страницам, которые нужны production
      E2E, присвоить `published` и добавить явные синтетические сведения
      о согласовании блоков, дополнений E2E и вложенных медиа. Добавить
      черновой и опубликованный сценарии для обоих режимов. Покрыть
      отклонение статуса проекта `demo`, а также сохранение ограничений
      для вложенного `demo`. Исключить runtime-данные из тестовых входов.
- [x] Запустить `pnpm format` и проверку форматирования runtime-данных.
      Выполнить сфокусированные тесты типов, схем, загрузчиков и интеграции.
      Затем запустить `pnpm verify`, `pnpm test:content-catalog`,
      `pnpm test:content-blocks` и `pnpm test:publication-policy`.
      Для `pnpm verify:release` собрать изолированный production-каталог
      без опубликованных проектов с тестовым HTTPS-origin.
- [x] Сверить список файлов с итоговым diff и записать результаты проверок.
      После закрытия критериев приёмки перенести задачу в `fixed`,
      обновить индекс, историю и фактическую длительность.

## Acceptance

- [x] Четыре сущности используют общий тип и схему. Статус проекта `demo`
      и неизвестные значения отклоняются.
- [x] Все 27 текущих проектов и запись стартового шаблона стали
      `draft`. ID, порядок, пути и содержимое статей сохранены.
- [x] Development показывает черновик на главной, в каталоге и по прямому
      URL. Страница помечена `noindex`, отсутствует в sitemap и не
      активирует проектную форму.
- [x] Production скрывает черновик из карточек, пагинации и sitemap.
      Прямой URL черновика отсутствует в сборке.
- [x] Опубликованный согласованный проект доступен и индексируется.
      Вложенный `demo` сохраняет ограничения индексации и форм. Услуги
      сохраняют существующее поведение.
- [x] Production-сборка с пустым каталогом проходит проверку релиза.
      Проверка выявляет ссылку из sitemap на отсутствующую страницу проекта.
- [x] Все обязательные проверки пройдены. Версионированные тесты используют
      синтетические данные.

## Files

Первые три группы описывают реализацию. Тесты и точки интеграции уточнить
по фактическим изменениям и перед закрытием задачи сверить с diff.
Пути приведены полностью для рабочего каталога этой задачи.

### Данные и шаблон

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\projects.json`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\data\projects.json`

### Типы, схемы и политика публикации

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\common\publicationStatus.ts` (создать)
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\core\publicationStatus.ts` (создать)
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\core\publicationStatus.test.ts` (создать)
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\project.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\site\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\features\articles\article.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\features\articles\contentBlocks.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\site\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\contentBlocks.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\aboutMedia.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\blockPublication.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.ts`

### Загрузка, ссылки и проверка релиза

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\catalogCards.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\[id].astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\checks\verifyReleaseMetadata.mjs`

### Тесты и фикстуры для обновления

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\catalogCards.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\pricing.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\_sitemap.xml.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCard.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\helpers\fixtures.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\project.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\schemaCompatibility.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\project.json`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\projects.json`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\projects\1.mdx`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\e2e\e2eOverrides.json`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\catalog.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\crawlerRoutes.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testPublicationPolicy.mjs`

### Точки интеграции для проверки

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\settings\siteMode.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\pricing.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\businessSolutions.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\businessSolutions.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\servicePublication.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\servicePublication.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\blockPublication.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\site\services.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\contentBlocks.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\aboutMedia.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\forms\articleContext.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\forms\articleContext.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\sitemap.xml.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\index.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\page\[page].astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectDetailHeader.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectDetailHeader.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\ContentBlocks.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\ContentBlocks.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\projects\ProjectsSection.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\projects\ProjectsSection.test.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\business-solutions\BusinessSolutionCard.astro`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\article.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\contentBlocks.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\services.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testContentCatalog.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testContentBlockFixtures.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\verifyContentInvariants.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\e2e\e2eServer.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\e2e\prepareE2eContent.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\checks\verifyBuiltQuality.mjs`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalog.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalogPagination.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\contentTable.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\contentMedia.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\media\gallery.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\catalogCards.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\responsive.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\noJavascript.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\tableOfContents.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\articleReveal.spec.ts`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\package.json`

### Учёт задачи

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\.codex\TASKS.md`
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\docs\codex\tasks\todo\425-project-publication-status.md`

## Status history

- 2026-12-17T15:25:57+03:00 fixed. Переведена в fixed по прямому указанию пользователя без запуска дополнительных проверок.

- 2026-12-17T04:20:03+03:00 backlog. Задача создана по согласованному плану.
- 2026-12-17T04:35:00+03:00 todo. Переведена в активную работу по указанию пользователя. Создана задача по согласованному плану.

## Handoff

Реализовано и проверено:

- Общий `PublicationStatus` и расширенная схема для блоков/media; project-level `demo` отклоняется.
- Production/runtime проекты и starter template переведены в `draft`; runtime содержит 27 записей с ID 1..27 в исходном порядке.
- Видимость проектов учитывает `siteMode`; статическая генерация, карточки и ссылки используют publication policy.
- `scripts/checks/verifyReleaseMetadata.mjs` проверяет metadata главной,
  правовых страниц, всех сгенерированных услуг и числовых каталогов проектов.
  Проверяет ссылки проектов в sitemap в обе стороны; пустой набор проектов
  допустим. Исправлены вычисление canonical главной и устаревшие service-slugs.
- Релизная проверка: `PUBLIC_SITE_URL=https://agency.example pnpm build`
  завершилась успешно с 0 сгенерированных project-каталогов;
  `pnpm verify:release` прошла. Добавленная для проверки ссылка на
  `/projects/999/` вызвала ожидаемый отказ `missing generated page`.
- E2E overrides публикуют синтетические проекты 1–3 с одобрением каждого
  блока и вложенного медиа; проект 3 сохраняет вложенное demo-media,
  проект 4 остаётся draft. Runtime-контент не входит в E2E inputs.
- Проверены project E2E: production Chromium 3/3; development Chromium
  assertions 3/3, draft-only повтор прошёл assertion, но Playwright runner
  завис при остановке preview и был прерван. Vitest: 3 файла, 19 тестов.
- Проверки `pnpm check`, `test:types`, `verify:boundaries`,
  `verify:content`, `test:content-catalog`, `test:content-blocks` и
  `test:publication-policy` прошли; проверен состав generated E2E fixture.
- Проверены focused Vitest: 8 файлов, 77 тестов; catalog integration: 13/13.
- Прошли `pnpm format`, `format:check`, `lint`, `check`, `test:types`, `verify:boundaries`, `verify:content`, `verify:css`, `test:content-catalog`, `test:content-blocks`, `test:publication-policy`.

- Текущий verification batch: `pnpm format`; `pnpm format:content` потребовался
  после того, как `format:content:check` обнаружила несоответствие runtime
  `projects.json`; повторная проверка прошла. Типы плюс 11 сфокусированных
  Vitest-файлов прошли (94 теста). Полный `pnpm verify` прошёл: 244 файла /
  1319 Vitest-тестов, coverage thresholds, сборка и 761 E2E-тест (10 штатных
  пропусков). Три content-policy команды прошли. Подготовлен изолированный
  каталог из четырёх synthetic fixture-проектов, все `draft`; production build
  в `dist/` создал 0 project routes, `PUBLIC_SITE_URL=https://agency.example
  pnpm verify:release` прошла. `dist/` оставлен от этой изолированной сборки.

Development acceptance для черновика расширена: домашняя секция включает всю
видимую коллекцию в `development`, каталог проверяется штатным поиском, прямой
URL проверяет `noindex`, отсутствие в sitemap и отсутствие формы. Unit-тест
`ProjectsSection` (5/5) и Chromium E2E-проверка черновика прошли. Полный
`pnpm verify` после этого изменения не запускался по просьбе пользователя.

Индекс `.codex/TASKS.md` не удалось обновить: файл защищён от записи и возвращает `EPERM`.

Задача переведена в `fixed` по прямому указанию пользователя без запуска дополнительных проверок.


Commit text:

feat: unify project publication status

Introduce shared draft/published publication contracts, keep development previews visible while excluding drafts from production output, and add synthetic publication-policy coverage plus release metadata checks.
