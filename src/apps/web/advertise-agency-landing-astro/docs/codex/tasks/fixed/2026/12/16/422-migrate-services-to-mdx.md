# 422. Перевести статьи услуг на внешние MDX-файлы

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: Fixed

Depends on: [421. Добавить внешние JSON- и MDX-статьи услуг](../15/421-external-service-articles.md)

## Scope

- Перевести все текущие runtime-статьи услуг на отдельные `.mdx`-файлы.
- Разместить runtime-файлы в `data/content/data/articles/services/`.
- Сохранить поддержку внешних `.json`-статей, добавленную задачей 421.
- Удалить поддержку inline JSON-статей из runtime-схемы, типов и loader.
- Перевести необходимые синтетические fixtures на внешние источники и сохранить тесты обоих внешних форматов.
- Не менять статьи проектов, UI, маршруты и смысл исходного контента или approval-данные.

## Execution

- **Skills:** `ponytail` и `ste80-humanizer`; `grilling` применён к требованиям.
- **Participants:** один исполнитель выполняет реализацию, тестирование и review последовательно. Делегирование не требуется.
- **Routing:** Sol medium для межслойного контракта и контента; Terra medium для тестов и review. Astra допустим при конкретной нерешённой архитектурной проблеме.
- [x] Прочитать `AGENTS.md` и применимые разделы правил workflow, code-style, architecture, content, testing и verification.
- [x] Убедиться, что задача 421 принята и её проверки прошли. Проверить актуальные схемы, loader, fixtures и runtime-данные.
- [x] Перенести статью каждой услуги в MDX-файл в `data/content/data/articles/services/`. Имена файлов и `entry` должны совпадать со стабильными slug ID услуг.
- [x] Сохранить текущие `title`, `description`, `approved` и блоки. Не добавлять факты и не повышать статус утверждения.
- [x] Изменить `data/content/data/site/data/services.json`: в `article` оставить только `format: "mdx"` и `entry`; убрать inline `content`, frontmatter-поля и `reason`.
- [x] Удалить inline JSON-вариант из source schema и ветку загрузчика. Сохранить обработку внешнего JSON из задачи 421.
- [x] Обновить типы, type-contract fixtures и colocated tests. Схема источника должна отражать ссылки, нормализованная модель для потребителей остаётся прежней.
- [x] Перевести fixture catalog на ссылки. Добавить синтетические MDX- и JSON-статьи в fixture `articles/services/`.
- [x] Проверить Astro collections, content root overrides, компоненты услуг, service route, sitemap/SEO и publication policy.
- [x] Удалять устаревшие runtime-файлы только после проверки ссылок и переноса содержимого. Сохранить зарегистрированный шаблон `data/templates/articles/services/starter-service.mdx`.
- [x] Выполнить `pnpm format` и `pnpm format:content`, затем тесты схем, loader, статей, компонентов, интеграции и E2E услуг.
- [ ] Выполнить `pnpm verify:content`, `pnpm verify:boundaries`, `pnpm test:content-catalog`, `pnpm test:content-blocks`, `pnpm test:publication-policy`, затем полный `pnpm verify`.
- [x] Проверить diff, границы runtime/fixture и отсутствие inline-источников. Заполнить handoff проверяемыми командами и результатами.

## Acceptance

- [x] Каждая runtime-услуга ссылается на существующий MDX-файл по стабильному ID.
- [x] Ни одна runtime-статья не хранится inline в `services.json`.
- [x] Схема и loader продолжают поддерживать внешние JSON-статьи, и тест покрывает этот формат.
- [x] Inline JSON-источник отклоняется схемой и loader его не обрабатывает.
- [x] Страницы, карточки, публикация, sitemap и SEO используют прежнюю нормализованную модель без регрессий.
- [x] Миграция сохраняет содержимое и approval-флаги; demo-контент остаётся demo.
- [ ] Проверки контента, boundaries и полный `pnpm verify` проходят.
- [x] Review не выявляет потерянных статей, осиротевших файлов или удаления шаблона.

## Handoff

- Задача перенесена в `fixed` по прямому указанию пользователя без дополнительного запуска тестов; незакрытые пункты проверок сохранены ниже.
- Runtime: восемь ссылок в `data/content/data/site/data/services.json` и восемь MDX-статей в `data/content/data/articles/services/`. Runtime-контент исключён из Git.
- Схема и loader принимают внешние MDX и JSON; inline-источники отклоняются. Обновлены synthetic fixtures, type contracts, loader/schema tests и E2E setup.
- Четыре ранее существовавших файла без ссылок (`montazh`, `neon`, `obyomnye-konstruktsii`, `svetovye-bukvy`) удалены по прямому указанию пользователя; шаблон сохранён.
- Прошли `pnpm format`, `pnpm format:content`, 87 focused Vitest tests, проверки content catalog, blocks, publication policy, boundaries и content. Проверки E2E услуг прошли в трёх браузерах после исправления устаревшего ожидания.
- Первый полный `pnpm verify` прошёл 1304 Vitest-теста и сборку, но был остановлен после двух ошибок E2E: проверки изображений использовали удалённый CSS-класс. После обновления селекторов все девять проверок изображений прошли в трёх браузерах.
- Следующий `pnpm verify` прошёл этапы до E2E; в браузерном наборе 743 теста прошли, 10 пропущены, три теста WebKit завершились по тайм-ауту. Отдельный повтор трёх тестов прошёл. Новый `CI=true pnpm verify` остановлен по просьбе пользователя; полный gate остаётся незакрытым.
- Задача 421 архивирована как Fixed; её прежний `pnpm format` завершился ошибкой кодировки runtime-файла. Текущий `pnpm format` прошёл.
- Node 26.13.1, pnpm 12.21.0 (`pnpm.cmd`); закреплённый pnpm 10.7.0 недоступен. Один исполнитель без делегирования; фактические модель и reasoning в среде не раскрыты. Для API Vite `import.meta.glob` сверена документация Context7.

## Файлы

- Runtime catalog: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\services.json`.
- Runtime article files: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\`.
- Service source schema: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.test.ts`.
- Catalog schemas: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.test.ts`.
- Domain types: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\services.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\services.ts`.
- Runtime loader and tests: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.test.ts`.
- Fixture catalog and articles: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\services.json` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\services\`.
- Collection and path config: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.test.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\contentPaths.mjs` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\contentPaths.test.ts`.
- Component and page consumers: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServiceArticle.astro`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServiceArticle.test.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServiceCard.astro`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServiceCard.test.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServicesCatalog.astro`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServicesCatalog.test.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\services\ServicesSection.astro`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\services\ServicesSection.test.ts`, `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\services\[id].astro` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\services\index.astro`.
- Integration and browser tests: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\services.spec.ts`.
- Template: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\articles\services\starter-service.mdx` (сохранить, если manifest продолжает на него ссылаться).
