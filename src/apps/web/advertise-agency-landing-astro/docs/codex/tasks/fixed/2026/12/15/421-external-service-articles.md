# 421. Добавить внешние JSON- и MDX-статьи услуг

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: Fixed

## Scope

- Добавить для услуг ссылки на внешние статьи в формате `mdx` или `json`.
- Хранить runtime-статьи в `data/content/data/articles/services/`.
- Сохранять текущий inline JSON-формат на переходный период. Его удалит задача 422.
- Сохранять единый валидированный формат статьи для компонентов и правил публикации.
- Не менять записи проектов, UI, маршруты и общий формат MDX-блоков.
- Использовать синтетические тестовые статьи в `tests/fixtures/content/`.

## Execution

- **Skills:** `ponytail` и `ste80-humanizer`; `grilling` применён к требованиям.
- **Participants:** один исполнитель выполняет реализацию, тестирование и review последовательно. Делегирование не требуется.
- **Routing:** Sol medium для согласованных контрактов загрузчика и схемы; Terra medium для тестов и итогового review. Astra не требуется.
- [x] Прочитать `AGENTS.md` и применимые разделы правил workflow, code-style, architecture, content, testing и verification.
- [x] Проверить текущие схемы, loader, `content.config.ts`, конфигурацию content roots и потребителей каталога услуг.
- [x] Задать контракт внешней ссылки с явным `format` (`mdx` или `json`) и `entry`; ограничить путь каталогом services и связать источник с услугой.
- [x] Реализовать чтение MDX существующей коллекцией Astro и ограниченным компилятором. Читать JSON как данные, без исполнения.
- [x] Валидировать метаданные и блоки обоих форматов общей схемой и применять publication policy.
- [x] Выдавать понятные ошибки при отсутствующем, некорректном или принадлежащем другой услуге источнике.
- [x] Сохранить inline JSON-источник на переходный период до задачи 422.
- [x] Обновить тесты схемы, loader, конфигурации коллекций и интеграции. Покрыть MDX, внешний и inline JSON, отсутствующие файлы, несовпадение ID, невалидные метаданные/блоки и publication policy.
- [x] Добавить синтетические MDX- и JSON-файлы в fixture content root и обновить fixture `services.json`.
- [ ] Выполнить `pnpm format`, затем focused tests, `pnpm test:content-catalog`, `pnpm test:content-blocks`, `pnpm test:publication-policy`, `pnpm check`, `pnpm verify:content` и `pnpm verify:boundaries`.
- [x] Просмотреть diff и передать в handoff команды, результаты и риски.

## Acceptance

- [x] Runtime-схема принимает внешние MDX- и JSON-ссылки.
- [x] Оба формата нормализуются в модель статьи, которую используют компоненты услуг.
- [x] Существующий inline JSON работает до выполнения задачи 422.
- [x] Ошибки источника указывают проблемную услугу или ссылку.
- [x] Тестовый контент находится только в `tests/fixtures/content/`.
- [x] Focused checks проходят. Неприменимые проверки обоснованы в handoff.
- [x] Review подтверждает соблюдение валидации, publication policy и content roots.

## Handoff

- `src/content/features/catalog/services.ts` использует коллекцию MDX,
  сохраняет ветку inline JSON и применяет общую политику публикации после
  нормализации. `src/content/loaders/serviceArticleJson.ts` читает JSON из
  каталога статей услуг и валидирует его через `serviceArticleSchema`.
- Внешняя JSON-ссылка использует `format: "json"`, `entry` и непустой
  `reason` согласно правилу для JSON fallback. Схема различает внешний и
  inline JSON по полям источника. `entry` ограничен slug услуги.
- Fixture catalog использует внешние MDX и JSON и сохраняет inline JSON.
  Скрипты подготовки CI и E2E копируют синтетические файлы статей.
- В `articlesContent.test.ts` исправлены проверки навигации и уведомления
  под текущую разметку страницы услуги.
- Прошли 61 focused test в шести файлах, `pnpm check`, `pnpm lint`,
  `pnpm test:content-catalog`, `pnpm test:content-blocks`,
  `pnpm test:publication-policy`, `pnpm verify:content` и
  `pnpm verify:boundaries`. Проверка кодировки 17 изменённых файлов прошла.
- `pnpm format` остановился на повреждённой кодировке существующего runtime
  файла `data/content/data/site/content/sections/services.json`. Изменённые
  файлы отформатированы отдельно. Runtime-файл не изменён.
- Последний этап выполнял Terra (`gpt-6.1-terra`) без делегирования.
  Доступная информация не указывает фактический уровень reasoning.

## Файлы

- Runtime data: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\services.json` (текущий inline content сохраняется до задачи 422).
- Runtime articles directory: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\`.
- Schema: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.test.ts`.
- Catalog validation: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.test.ts`.
- Loader: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.test.ts`.
- Astro collection configuration: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content.config.test.ts`.
- Content path configuration: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\contentPaths.mjs` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\contentPaths.test.ts`.
- Fixture catalog: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\services.json`.
- Fixture article directory: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\services\`.
- Article block compiler/schema: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\loaders\mdxBlocks.mjs` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\contentBlocks.ts` (только если требования обоих форматов выявят необходимое изменение).
- Integration consumers: `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts`.



## Closure note

Задача перемещена в fixed по запросу пользователя без повторного запуска тестов. Предыдущие результаты проверок сохранены в handoff; текущий review diff не выявил блокирующих замечаний.
