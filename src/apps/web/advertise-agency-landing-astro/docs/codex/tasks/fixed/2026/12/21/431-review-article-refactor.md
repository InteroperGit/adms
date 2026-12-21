# 431 — Проверить большой diff рефакторинга статей

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: fixed

Created: 2026-12-21T00:12:16+03:00

## Status history

- 2026-12-21T06:08:00+03:00 — fixed; acceptance criteria completed, verify:quality limitation documented in Handoff.


- 2026-12-21T02:47:23+03:00 — todo

- 2026-12-21T00:12:16+03:00 — backlog

## Goal

Зафиксировать фактический состав большого diff по унификации страниц статей и довести оставшийся дефект кодировки до готового состояния.

## Scope

- Добавлены общие `Article.astro`, `prepareContentBlocks.ts` и `ProjectDetails.astro` с colocated-тестами.
- Страницы `src/pages/projects/[id].astro` и `src/pages/services/[id].astro` переведены на общий Article, общие хлебные крошки, SEO/noindex и контекст владельца.
- Удалены `ServiceArticle` и `ProjectDetailHeader` вместе с их тестами.
- `ContentBlocks.astro`, блоки статей, `ProjectCard` и типографические стили переведены на единый порядок блоков, фильтрацию по режиму сайта и общий контекст форм.
- Поле `status` сделано обязательным для каждого блока; статусы изображений и provenance удалены из типов, схем, загрузчиков, политик и фикстур.
- Политики публикации проектов, услуг и блоков обновлены: production показывает опубликованные сущности, а опубликованный проект или услуга требуют опубликованную статью.
- Обновлены loaders, validators, sitemap, article context, media validators и связанные типовые контракты.
- Удалены provenance-модуль и `blockApproval.json`; media и content fixtures переведены на статус блока.
- Добавлены `formatArgs.mjs`, `formatMdx.mjs`, `formatMdxBlocks.mjs`, `formatMdxBlocks.test.mjs` и `formatPrettier.mjs`; команды форматирования в `package.json` упрощены.
- Форматированы MDX/JSON-шаблоны и фикстуры; обновлены правила content/verification и project indexes.
- Расширены интеграционные, компонентные и E2E-тесты; добавлен `tests/e2e/content/article.spec.ts`; подготовка E2E публикует `neon` и `svetovye-bukvy` и согласует статусы.
- В `src/components/features/projects/ProjectDetails.astro` исправить mojibake-подписи `Р—Р°РєР°Р·С‡РёРє`, `Р“РѕРґ` и `РЈС‚РѕС‡РЅСЏРµС‚СЃСЏ` на `Заказчик`, `Год` и `Уточняется`.
- Проверять Astro-компоненты с типизированным `Props`, явными `import type` и отдельным `astro check`; сохранять `strict`, `noImplicitAny` и `strictNullChecks`.
- Убрать красную рамку вокруг каталога проектов после возврата по хлебным крошкам со страницы проекта, сохранив состояние каталога и видимый клавиатурный фокус.
- Не ослаблять проверки и не менять несвязанные пользовательские изменения.

## Review findings and remediation tasks

- [x] **P1 — исправить mojibake в `src/components/features/projects/ProjectDetails.astro:15,19,24`.** Заменить повреждённые пользовательские подписи на `Заказчик`, `Год` и `Уточняется`. После изменения проверить, что соседние русские строки также сохранены в UTF-8.
  - Проверка: `pnpm exec prettier src/components/features/projects/ProjectDetails.astro --check`.
  - Проверка поведения: `pnpm exec vitest run src/components/features/projects/ProjectDetails.test.ts tests/integration/articlesContent.test.ts`.

Полный аудит всех изменённых и добавленных `.astro` и `.ts` файлов выполнен двумя независимыми субагентами. В охват вошли компоненты `Article`, `ContentBlocks`, все article blocks, `ProjectCard`, `ProjectDetails`, страницы проектов и услуг, sitemap, loaders, validators, publication policies, article context, about media, format scripts, fixture contracts, интеграционные и E2E-модули, а также удалённые связанные модули. Дополнительных подтверждённых замечаний не найдено: `any`, `ts-ignore`, небезопасные runtime-casts, нарушения `import type`, ослабление strict flags, ошибки Astro Props, маршрутизации, статусов публикации, HTML/accessibility и SSR/runtime safety не обнаружены.
## Professional refactoring tasks

- [x] **P2 — убрать красную рамку каталога при возврате.** При переходе по хлебным крошкам со страницы статьи проекта на страницу «Проекты» каталог не должен получать красную рамку. Сохранить восстановление фильтров, страницы и якоря, а также видимый фокус при работе с клавиатурой. Дополнить целевой сценарий `tests/e2e/content/catalog.spec.ts` проверкой возврата и фокуса; выполнить этот сценарий.
- [x] **P2 — типизированный dispatch блоков.** В `src/components/features/articles/ContentBlocks.astro:13-75` и `:46-91` заменить длинную цепочку условий по `block.type` на typed renderer registry или отдельный `ArticleBlockRenderer` с exhaustive-проверкой `never`. Новый тип блока должен регистрироваться в одном месте. Проверить component tests всех блоков и `pnpm astro check`.
- [x] **P2 — убрать маскирование Props.** В `src/components/features/articles/ContentBlocks.astro:20,33` убрать `Astro.props as Props`; использовать прямую типизацию Astro Props, чтобы несовместимые входные данные выявлялись компилятором. Повторить поиск `Astro.props as` в изменённых Astro-файлах. Проверить `pnpm test:types`, `pnpm astro check` и тесты ContentBlocks.
- [x] **P3 — общий контракт breadcrumbs.** В `src/components/features/articles/Article.astro:7-15` заменить inline-тип breadcrumbs на импорт общего `BreadcrumbItem`/shared type, используемого компонентом Breadcrumbs. Проверить Article tests и `pnpm astro check`.
- [x] **P2 — единая visibility policy для маршрутов.** Унифицировать различающиеся правила в `src/pages/projects/[id].astro`, `src/pages/services/[id].astro` и `src/pages/sitemap.xml.ts`: вынести общие `getVisibleProjectPaths`/`getVisibleServicePaths` или route helpers в policy-модули. Проверить publication-policy tests и `tests/integration/articlesContent.test.ts`.
- [x] **P2 — общий page view model публикации.** Убрать дублирование вычислений `pagePublished`, `noindex` и owner context между страницами проектов и услуг; ввести небольшой типизированный helper/view model, чтобы SEO и доступность страницы не расходились при дальнейшем изменении политики. Проверить Article/ProjectDetails tests и integration route tests.
- [x] **P3 — корректная нормализация anchor для кириллицы.** В `src/content/features/articles/prepareContentBlocks.ts:15-20` заменить ASCII-only нормализацию заголовков на Unicode-aware/transliteration алгоритм с детерминированным fallback и сохранением уникальности. Добавить тесты для русских заголовков и проверить `prepareContentBlocks.test.ts`.
- [x] **P3 — не дублировать service id в owner category.** Сделать `category` необязательным в общем `ArticleContext`/page view model и убрать из `createServicePageViewModel` присваивание `category: service.id`; сохранить безопасный отказ регистрации формы без категории.
- [x] **P3 — убрать `kind` из page owner context.** Если тип принадлежности статьи не нужен вне форм, удалить `kind` из `ArticleContext` и page view model; использовать `block.context` как источник типа формы, сохранить `id`, `category` и `published`, а также внешние поля `projectId`/`serviceId` в form payload. Обновить `getArticleFormRegistration`, `OrderFormBlock`, page view model и связанные component/integration tests.
- [x] **P2 — убрать non-null assertion в publication policy.** В `src/validation/policies/servicePublication.ts:getPublishedServicePaths` заменить `service.href!` на явный type guard `hasHref` или map с type predicate. Проверить strict typecheck и сценарии published/empty href в servicePublication tests.
- [x] **P2 — декомпозировать buildServiceCards.** В `src/content/features/catalog/services.ts:buildServiceCards` разделить индексацию сервисов, валидацию ссылок, фильтрацию visibility/selection и маппинг карточек на небольшие типизированные helpers без изменения ошибок и порядка результатов. Проверить catalog cards/services tests.
- [x] **P2 — устранить дублирование загрузки authored article.** В `src/content/features/catalog/projects.ts` и `src/content/features/catalog/services.ts` вынести общий механизм разрешения JSON/MDX статьи, проверки отсутствующей/несовпадающей записи и формирования диагностики в shared typed loader helper. Проверить catalog projects/services tests и article integration tests.
- [x] **P3 — проверить семантику ProjectDetails.** В `src/components/features/projects/ProjectDetails.astro:14` оценить замену generic wrappers в `<dl>` на явные пары `<dt>/<dd>` либо зафиксировать поддерживаемый HTML target. Добавить/обновить component test на семантическую структуру.
- [x] **P3 — документировать fallback для `:has()`.** Для `src/components/features/articles/ContentBlocks.astro:141-147` проверить поддержку `:has()` в целевых браузерах и сохранить рабочий JS/no-JS fallback для focus/target reveal. Подтвердить узкий/широкий E2E-сценарии.
## Execution

- [ ] Перенести задачу в `todo`, прочитать применимые правила и сверить фактический inventory с текущим diff.
- [x] Исправить кодировку в `ProjectDetails.astro` и проверить соседние строки на аналогичные повреждения.
- [ ] Провести ревью Astro/TypeScript-контрактов, маршрутов, политик публикации и E2E-подготовки.
- [ ] Сверить результат с [официальной документацией Astro по TypeScript](https://docs.astro.build/en/guides/typescript/) и [документацией TypeScript по строгим проверкам](https://www.typescriptlang.org/docs/handbook/2/basic-types.html).
- [ ] Запустить форматирование и целевые проверки затронутых компонентов, интеграционных тестов и браузерных сценариев.
- [ ] Проверить diff и записать результаты, риски и оставшиеся ограничения в Handoff.
- [ ] После приёмки перенести задачу в `fixed` и обновить `.codex/TASKS.md`.

## Acceptance

- [x] В `ProjectDetails.astro` нет mojibake, пользователь видит корректные русские подписи.
- [x] После возврата по хлебным крошкам красная рамка вокруг каталога проектов не появляется, состояние каталога и видимый клавиатурный фокус сохранены.
- [x] Astro и TypeScript-контракты изменённых страниц, компонентов и политик согласованы.
- [x] Подготовка E2E-фикстур не скрывает опубликованные статьи и не ломает контекст форм.
- [x] Целевые тесты и форматирование проходят.
- [x] Все замечания ревью закрыты или явно описаны в Handoff.

## Handoff

2026-12-21T06:08:00+03:00: Обновлена интеграционная E2E-фикстура контекста форм на единый контракт `{ id, category, published }`. Целевой `tests/integration/inquiry.test.ts` прошёл (5 тестов), форматирование и типовые проверки прошли. `pnpm verify` выполнил все этапы до `verify:quality`; сборка и покрытие прошли, но `verify:quality` завершился ошибкой из-за уже существующих ссылок на отсутствующие маршруты `/services/*` в собранных страницах. Это ограничение явно зафиксировано.

2026-12-21T05:30:00+03:00: Исправлен возврат по breadcrumbs проекта: pointer-навигация снимает отложенный fragment-фокус каталога, keyboard-навигация сохраняет видимый фокус; фильтры, страница и #catalog-results восстанавливаются. Проверки: pnpm format, 38 runtime tests, catalog.spec.ts Chromium (8 passed), pnpm test:types.

2026-12-21T03:40:10+03:00: страницы и sitemap используют общий отбор проектов и
услуг; sitemap сохраняет production-ограничения и в development. Прошли
`pnpm test:publication-policy`, 40 целевых тестов, `pnpm check`, `pnpm lint`,
`pnpm test:types`, `pnpm format` и `pnpm format:check`. Context7 предоставил
текущую документацию Astro вместо недоступной документации версии 7.4.12;
использование `getStaticPaths` осталось прежним.

2026-12-21T03:34:56+03:00: `Article` и `Breadcrumbs` используют общий тип
`src/types/common/breadcrumb.ts`. `pnpm format`, `pnpm astro check` и оба теста
`Article.test.ts` прошли.

2026-12-21T03:27:00+03:00: `ContentBlocks.astro` использует `Astro.props`
напрямую; поиск `Astro.props as` в двух изменённых Astro-файлах совпадений не
нашёл. `pnpm test:types`, `pnpm astro check` и 13 тестов ContentBlocks прошли.

2026-12-21T03:11:41+03:00: добавлен `ArticleBlockRenderer` с проверкой
исчерпывающего списка блоков и типизированной связью компонентов с props.
`pnpm astro check` прошёл; 22 файла с component, policy и integration tests —
130 тестов прошли. С разрешения пользователя добавлен отсутствовавший импорт
`SiteMode` в `servicePublication.ts` для прохождения Astro-проверки.

Общая проверка: 1321 тест и проверка покрытия прошли, сборка завершилась;
`verify:quality` обнаружила ссылки на отсутствующие маршруты услуг в сборке.
Полный E2E-набор остановлен по просьбе пользователя; результаты неполные.
Не запускать полные наборы тестов без явного запроса пользователя.

2026-12-21T03:01:39+03:00: подписи в `ProjectDetails.astro` уже были
исправлены на момент проверки; других русских строк в компоненте нет.
`pnpm.cmd verify:encoding -- src/components/features/projects/ProjectDetails.astro`
и проверка Prettier прошли. Vitest для `ProjectDetails.test.ts` и
`articlesContent.test.ts`: 2 файла, 35 тестов прошли.

Предварительное ревью текущего diff выполнено отдельным субагентом. В diff 111 изменённых файлов. Фактические изменения перечислены в Scope. Подтверждённый дефект: в `ProjectDetails.astro` повреждены UTF-8-подписи `Заказчик`, `Год` и `Уточняется`. Остальные проверенные участки `Article`, страниц проектов и услуг, `ContentBlocks`, publication policy и E2E-подготовки выглядят согласованными. Полное выполнение задачи отложено до отдельного запуска.

Актуализация аудита 2026-12-21: два независимых субагента повторно проверили все 75 изменённых/добавленных файлов `.ts` и `.astro` из `git status`/`git diff`, распределив Astro и TypeScript по отдельным потокам. Подтверждена только задача P1 из раздела `Review findings and remediation tasks`; дополнительных замечаний не выявлено. Выполнение этой задачи остаётся отдельным следующим шагом.
