# 420. Исправить статическую пагинацию и runtime каталога проектов

- **Executor:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: Todo
Created: 2026-12-15

## Scope

- Перевести выбор серверной страницы каталога проектов с разбора pathname и
  `Astro.url.searchParams` на `Astro.params.page`.
- Вынести общий HTML и серверную подготовку каталога в новый компонент
  `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro`.
- Оставить `/projects/` первой страницей по умолчанию и генерировать только
  `/projects/page/2/` и последующие существующие маршруты. Не создавать
  `/projects/page/1/`.
- Убрать серверную поддержку `?page=`. Клиентский runtime не должен считать
  query `page` источником серверной страницы.
- Сохранить только статические ссылки пагинации без query `page`. Сохранить
  query поиска и категории, hash и нативную навигацию без JavaScript.
- Для страниц 2 и далее добавить суффикс ` — страница N` в конец итогового
  `<title>`, после применения шаблона заголовка Layout. Описание и H1 не
  менять. Canonical должен использовать существующий путь Layout без query и
  hash.
- Убрать `overflow-wrap: anywhere` с контейнера всей страницы и шапки
  каталога. Использовать `break-word` только в шапке, а `anywhere` добавлять
  точечно только при доказанной необходимости.
- Заменить комментарий про копирование шапки каталога услуг на описание
  фактической ответственности блока. Создание общего `CatalogIntro.astro`
  оставить за рамками этой задачи.
- Связать тип карточки и `items[].props` в `Catalog.astro` дженериком
  `T extends Record<string, unknown>`. `Item` должен принимать `T`, а каждый
  элемент `items` должен хранить `props: T`.
- Сделать `basePath` обязательным источником маршрута и убрать fallback
  `"/projects/"` из runtime общего каталога.
- При неизвестном `?category=foo` выбирать опцию «Все категории» и при
  инициализации, и после `popstate`. Не оставлять select без выбранной опции.
- Убрать дублирование построения URL между `writeState` и `pageUrl`. История
  должна сравнивать результат `pageUrl` с текущими pathname, search и hash.
- Уменьшить сложность `applyFilters`: собрать records один раз при
  инициализации, вычислять совпавшие позиции через `Map` и не вызывать
  `indexOf` для каждой карточки при каждом обновлении.
- Проверить использование `countValue`. Сохранить его, если счётчик меняется
  в интерфейсе, и закрепить `aria-live="polite"`. Удалить только мёртвый
  контракт, если элемент действительно не нужен.
- Обеспечить `tabindex="-1"` на `[data-catalog-results]`, `hidden` у пустого
  состояния поиска в исходном HTML и минимальную вспышку полного списка при
  URL с `?q=`.
- Передавать русские подписи `First page`, `Last page` и `Page N` из общего
  `labels` в серверный Pagination и клиентский runtime через `data-*`. Не
  оставлять английские aria-label рядом с русским текстом.
- Если позже будет подключён `<ClientRouter />`, инициализировать каталог на
  `astro:page-load`, снимать обработчики и таймеры предыдущей инициализации
  через `AbortController` или эквивалентный cleanup. Сейчас не добавлять
  `<ClientRouter />` и не менять конфигурацию view transitions.
- Не переходить на JSON-индекс в рамках этой задачи. Сохранить текущий
  серверный набор карточек и отдельно проверить объём HTML.

## Execution

### Affected files

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\index.astro`
  — заменить собственную разметку общим `ProjectCatalogPage` без `currentPage`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\page\[page].astro`
  — импортировать `ProjectCatalogPage`, передать
  `Number(Astro.params.page)`, сохранить `getStaticPaths` со страницами от 2.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro`
  — создать компонент с `currentPage = 1`, подготовкой items, Layout,
  Breadcrumbs, Catalog, pageHref, стилями и runtime script imports.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\Layout.astro`
  — добавить минимальный необязательный суффикс title либо другой явный
  контракт, который добавляет номер в конец уже вычисленного pageTitle, не
  меняя description, H1, canonical и OG/Twitter URL.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\Catalog.astro`
  — применить дженерик props, сохранить обязательный basePath и передать
  labels в Pagination для локализации runtime.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\CatalogGrid.astro`
  — сохранить или добавить `data-catalog-results` и `tabindex="-1"`; проверить
  typed Item props и статическое скрытие карточек не текущей страницы.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\CatalogControls.astro`
  — сохранить native select и стабильное значение `value=""` для «Все
  категории».
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\CatalogCount.astro`
  — сохранить `role="status"` и `aria-live="polite"`, если счётчик остаётся
  частью интерфейса.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\CatalogEmpty.astro`
  — сохранить `hidden` у search-empty состояния в исходной разметке.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\ui\pagination\Pagination.astro`
  — расширить labels локализованными aria-шаблонами и передать их в `data-*`;
  серверные links должны использовать тот же источник labels.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\catalogRuntime.ts`
  — читать номер только из route path, нормализовать неизвестную категорию,
  использовать один pageUrl в writeState, кэшировать records и Map позиций,
  применять локализованные data-атрибуты, сохранить native links и focus.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\projectCatalogRuntime.ts`
  — оставить обработчик возврата проекта совместимым с текущим каталогом;
  при подключении ClientRouter подготовить повторную инициализацию по
  `astro:page-load` без двойных document listeners.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\Catalog.test.ts`
  — обновить typed props, обязательный basePath, accessibility attributes,
  hidden state и локализованные labels.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\ui\pagination\Pagination.test.ts`
  — проверить русские aria-label из labels и data-атрибуты, включая Page N,
  первую и последнюю страницы.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\catalogRuntime.test.ts`
  — покрыть неизвестную категорию, popstate, единую pageUrl, удаление page,
  Map-позиции совпадений и локализованные labels.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.test.ts`
  — создать colocated тест default currentPage и title suffix contract.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\catalog.test.ts`
  — передавать params для каждой numbered route, проверять ровно видимые
  карточки текущей страницы, native href, title suffix, canonical без query и
  hash, labels, accessibility attributes и отсутствие page= server branch.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalogPagination.spec.ts`
  — сохранить проверки JavaScript и добавить/уточнить static suite с
  `javaScriptEnabled: false`: переходы, exact current cards, aria-current,
  direct numbered route, back link и native links.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalog.spec.ts`
  — проверить поиск, неизвестную категорию, count/live region и отсутствие
  заметного полного списка при query.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\catalogTitles.spec.ts`
  — обновить проверки общей шапки после переноса, включая узкие viewport и
  `break-word`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\helpers\pageContract.ts`
  — менять только если новый title suffix требует расширения общего matcher.

### Implementation checklist

- [x] Перенести страницу проектов в `ProjectCatalogPage.astro` и передать
  `Astro.params.page` только из `[page].astro`.
- [x] Удалить regex pathname и серверное `Astro.url.searchParams` из страницы.
- [x] Добавить title suffix в конец итогового Layout title и сохранить
  description, H1 и canonical path.
- [x] Сделать Catalog props generic и basePath обязательным без fallback.
- [x] Исправить static accessibility markup и локализованные pagination labels.
- [x] Исправить runtime state, category fallback, URL helper и Map filtering.
- [x] Оставить условную `astro:page-load` интеграцию только как совместимый
  cleanup-путь, если ClientRouter появится в коде. Не добавлять роутер.
- [x] Обновить все перечисленные тесты и не добавлять production fixtures.
- [x] Выполнить `pnpm format` после правок до тестов.

### Focused checks

- [x] `pnpm exec vitest run src/components/features/catalog/Catalog.test.ts src/components/features/catalog/catalogRuntime.test.ts src/components/ui/pagination/Pagination.test.ts src/components/features/projects/ProjectCatalogPage.test.ts tests/integration/catalog.test.ts`
- [x] `pnpm exec playwright test tests/e2e/content/catalogPagination.spec.ts tests/e2e/content/catalog.spec.ts tests/e2e/content/catalogTitles.spec.ts`
- [x] `pnpm check`
- [x] `pnpm lint`
- [x] `pnpm format:check`
- [x] `pnpm build`
- [ ] После успешной реализации выполнить полный `pnpm verify`.

### Acceptance criteria

- [x] `/projects/` показывает первую страницу, `/projects/page/2/` показывает
  вторую, а `/projects/page/1/` и несуществующие страницы не генерируются.
- [x] При отключённом JavaScript на каждой странице видны только карточки
  текущей статической страницы, а ссылки пагинации переходят по native URL.
- [ ] При отключённом JavaScript сохранять текущие query и hash в ссылках.
  Блокер: статически сгенерированный HTML не получает URL посетителя.
- [x] `?page=` не меняет серверную страницу и не используется runtime для
  выбора страницы. Старые ссылки с этим параметром открывают первую страницу.
- [x] Неизвестная категория выбирает «Все категории» после начальной загрузки
  и после back/forward.
- [x] Все pagination aria-label локализованы через labels. Английские строки
  отсутствуют в серверной и клиентской пагинации.
- [x] Фокус после клиентской пагинации переходит на results grid.
- [x] Count имеет `aria-live="polite"`, search-empty изначально hidden.
- [x] При `?q=` исходный HTML не показывает неверную карточку до применения
  фильтра или вспышка исключена проверенным способом.
- [x] `applyFilters` не использует `indexOf` для сопоставления каждой карточки.
- [x] Generic Catalog запрещает props карточки, не совпадающие с Item.
- [x] Для numbered page итоговый title заканчивается ` — страница N`, описание
  и H1 сохраняются, canonical абсолютный и не содержит query/hash.
- [x] На узком viewport слова могут переноситься в intro, но кнопки и фильтры
  не получают глобальный `overflow-wrap: anywhere`.

### Handoff

- The full browser matrix finished with 745 passing, 10 skipped and one WebKit
  failure: the cookie banner covered the ordering carousel's mouse target.
  The test now accepts cookies first and its focused run passed in all three
  browsers. The full verification must be rerun after that test change.
- One earlier coverage run hit a pricing-test timeout; all seven pricing tests
  passed separately, and the next complete coverage run passed its thresholds.
- Firefox occasionally interrupted the gallery's initial smooth thumbnail
  scroll, causing the full browser suite to fail. Opening now reveals the
  selected thumbnail immediately; six repeated Firefox scenarios passed.
- Pagination receives `labels.pagination` directly for its navigation label;
  focused component and runtime tests passed after the requested cleanup.
- First `pnpm verify` stopped in browser tests: the preferences motion test's
  `header` selector matched both the site and catalog headers. Scoped it to
  `[data-auto-hide-header]`; the focused scenario passed in all three engines.
- Catalog content now requires `paginationFirst`, `paginationLast` and
  `paginationPage` in `catalogLabels`; local runtime data, the starter
  template and synthetic fixture were updated together.
- `pnpm.cmd test:content-catalog` passed for the expanded labels schema.
- `pnpm build` passed. Generated page 1 is 118,143 bytes and page 2 is 118,195
  bytes; each contains 27 catalog items. Pages 1 and 4 under `/page/` are absent.

- Shared page and title: focused Vitest passed (60 tests); `pnpm check`
  passed after these changes. Integration tests cover pages 1–3 and metadata.
- `rg -n 'ClientRouter|astro:page-load' src` found no ClientRouter. No catalog
  lifecycle integration or router was added; the conditional path is deferred.
- Runtime: 36 focused tests passed, including unknown categories on entry and
  popstate, legacy numeric page queries, URL state, focus, and filtered paging.
- Static a11y and labels: focused component and integration tests passed (62
  tests total); Chromium verified focus and native pagination.
- Focused Playwright: 45 passed across Chromium, Firefox and WebKit, including
  no-JavaScript navigation, keyboard focus and narrow catalog headings.
- Generic contract: `pnpm check` passed with the real caller; a temporary
  mismatched-card fixture produced the expected TS2322, then was removed.
- Static HTML cannot derive a visitor's query or fragment without JavaScript:
  native links navigate correctly, but preserving those values requires the
  client runtime. Query and fragment preservation without JS remains blocked by
  the static-generation constraint.
- Final focused Vitest invocation passed 62 tests after the static route and
  generic changes; Chromium also passed the new early-render regression.
- Updated focused Playwright suite passed 51 tests in Chromium, Firefox and
  WebKit, including the delayed-script search regression. `pnpm check`,
  `pnpm lint`, and `pnpm format:check` passed.

- [ ] Указать изменённые файлы, focused checks и полный `pnpm verify`.
- [x] Отдельно указать размер HTML и число `[data-catalog-item]` на первой и
  второй страницах. JSON-индекс не реализовывать.
- [x] Указать, что ClientRouter не подключался и условная ветка
  `astro:page-load` проверена только при наличии соответствующего кода.
- [ ] Переместить задачу из backlog в `fixed/YYYY/MM/DD/` только после всех
  проверок и обновить `.codex/TASKS.md`.
