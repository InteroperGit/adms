# 423 — Унифицировать статусы публикации услуг

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6-sol`), reasoning: `medium`.

Status: fixed

## Scope

- Заменить поля `confirmed` и `copyApproved` услуги одним `status` со значениями
  `draft` и `published`.
- Удалить общий `services.copyApproved`.
- Заменить `article.approved` в статьях услуг на `article.status` со значениями
  `draft` и `published`.
- Сохранять отдельные статусы услуги и статьи. Production-сборка должна
  завершаться ошибкой, если услуга имеет `status: "published"`, а её статья —
  `status: "draft"`.
- Не разрешать публикацию услуги только по статусу статьи. Маршрут услуги
  публикуется и индексируется только при опубликованной услуге и статье, а
  также при соблюдении существующих проверок блоков, прав и маршрута.
- Черновые услуги остаются доступными для разработки по текущим правилам
  окружения, но исключаются из production-каталога, sitemap и индекса.
- Ограничить миграцию каталогом услуг и их статьями. Не менять статусы
  проектов, блоков, изображений и других разделов; не удалять их `demo`.
- Обновить runtime-данные, шаблоны, типы, схемы, политики и фикстуры вместе.
- Перед правками найти все использования старых полей через `rg` и добавить
  найденные файлы в перечень задачи, если они ещё не указаны ниже.

## Execution

- [x] Прочитать `AGENTS.md`, `docs/codex/rules/workflow.md`,
      `docs/codex/rules/code-style.md`, `docs/codex/rules/content.md`,
      `docs/codex/rules/testing.md` и `docs/codex/rules/verification.md`.
- [x] Использовать `ponytail`; при изменении Astro-компонентов применить
      `astro-best-practices`. Не менять компоненты без необходимости.
- [x] Проверить все ссылки на `confirmed`, `copyApproved` и `article.approved`.
      Редактируемые файлы, известные при создании задачи:
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\services.json`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\vyveski.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\interernye-logotipy.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\soglasovanie-vyvesok.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\reklama-na-transporte.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\stendy-i-tablichki.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\poligrafiya-24-7.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\suveniry.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\articles\services\upakovka-i-zapusk-biznesa.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\data\services.json`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\services.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\articles\serviceArticles.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\servicePublication.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.test.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\servicePublication.test.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.test.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\services.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\services.json`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\services.json`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\services\starter-service.mdx`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts`
  - [x] `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\crawlerRoutes.test.ts`
  - [x] `data/templates/site/content/sections/services.json`
  - [x] `scripts/e2e/prepareE2eContent.mjs`
  - [x] `src/content.config.test.ts`
  - [x] `src/content/loaders/serviceArticleJson.test.ts`
  - [x] `tests/fixtures/content/articles/mdx/service.mdx`
  - [x] `tests/fixtures/content/e2e/e2eOverrides.json`
  - [x] `tests/fixtures/content/site/articles/services/{montazh,neon,obyomnye-konstruktsii,svetovye-bukvy}.mdx`
  - [x] `tests/fixtures/content/site/articles/services/vyveski.json`
  - [x] `tests/fixtures/content/site/content/sections/services.json`
  - [x] `data/content/data/site/content/sections/services.json` (исправлена кодировка).
- [x] Обновить типы и строгие схемы. Запретить старые и неизвестные поля и
      статусы; проверить согласованность `published`-услуги со статусом её
      статьи до формирования опубликованных маршрутов.
- [x] Перенести данные услуг и их MDX-frontmatter на новые статусы. Для
      текущих неподтверждённых записей установить `draft`; не считать старые
      флаги или факт прохождения сборки доказательством редакционного одобрения.
- [x] Переписать публикационную политику, catalog consumers, sitemap и
      интеграционные сценарии без общего флага раздела и без `demo` для услуг.
- [x] Обновить позитивные и негативные type-contract fixtures. Не менять
      unrelated `copyApproved`, `approved` и `demo` в других сущностях.
- [x] Запустить сфокусированные тесты схем, каталога, публикационной политики,
      интеграции статей и sitemap. Затем выполнить `pnpm format` и `pnpm verify`.
- [x] Проверить `pnpm verify:content`, `pnpm check`, отсутствие старых полей в
      относящихся к услугам данных и тестах, а также полный diff.
- [x] Заполнить Handoff фактическим списком изменённых файлов, командами,
      результатами и оставшимися ограничениями.

## Acceptance

- [x] Услуга и статья принимают только `draft` или `published`.
- [x] Общий `services.copyApproved`, поля услуги `confirmed`/`copyApproved` и
      поле статьи `approved` удалены из контрактов и данных услуг.
- [x] Валидатор отклоняет услугу `published` со статьёй `draft`.
- [x] Подтвердить отдельным негативным сценарием, что production-сборка
      завершается ошибкой при услуге `published` со статьёй `draft`.
- [x] Услуга `draft` не попадает в production-каталог, sitemap или индекс,
      даже если её статья имеет статус `published`.
- [x] Опубликованная услуга с опубликованной статьёй проходит публикационные
      проверки только при выполнении действующих требований к содержимому,
      provenance, правам и маршруту.
- [x] Существующие правила статусов проектов, блоков, медиа и других разделов
      сохраняются.
- [ ] Все применимые проверки проекта проходят; полный diff проверен.

## Handoff

- Обновлены контракты, схемы и публикационная политика услуг, загрузчик
  каталога, runtime-данные и шаблоны, статьи и тестовые фикстуры; полный
  перечень файлов приведён в Execution. Исправлена кодировка русского текста
  в данных и фикстуре раздела услуг. Компоненты Astro не изменялись, поэтому
  `astro-best-practices` не применялся.
- В копии runtime-контента для услуги `vyveski` задан `status: published`,
  для её статьи сохранён `status: draft`. `pnpm build:production` с этой копией
  завершился с кодом 1 и сообщением `items.0.article.status: Published services
  require a published article`. Исходный runtime-контент не изменялся.
- Выполнены сфокусированные проверки, `pnpm format`, `pnpm verify:content`,
  `pnpm check`, `pnpm test:types` и `git diff --check`. В последнем
  `pnpm verify` прошли форматирование, lint, boundaries, CSS, content, Astro
  check, type contracts, component checks, coverage, production build и quality.
- E2E: 743 прошли, 10 пропущены, 3 завершились ошибкой в трёх браузерах из-за
  повреждённой кодировки в `tests/fixtures/content/site/content/sections/services.json`.
  Фикстура исправлена после запуска; по указанию пользователя повторные тесты
  не запускать. Полный `pnpm verify` завершился с ошибкой, поэтому итоговый
  критерий проверок остаётся открытым.
- Задача перенесена в fixed по прямому указанию пользователя при незакрытом
  критерии проверок.
