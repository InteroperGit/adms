# 424 — Собирать карточки из каталога услуг

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (архивировано по указанию пользователя; проверки не завершены)

## Scope

- Собирать карточки в `introduction`, секции услуг на главной и `/services/` по
  `cards[].id`. Брать заголовок из `name` и описание из `description` записи в
  `data/services.json`.
- Хранить в карточке `id`, `width`, `height` и необязательные `image`,
  `variant`, `titleSize`, `layout`, `action`. Каждая сетка задаёт своё
  оформление и изображение для услуги.
- Передавать `action` карточки с её подписью, ссылкой, стилем и доступным
  именем. При отсутствии `action` выводить карточку без CTA.
- Сохранять порядок каждого массива `cards`. В секции услуг на главной нужна
  одна запись оформления на услугу. У `introduction` и `/services/` свои наборы
  карточек.
- Отклонять неизвестные и повторяющиеся `id` до фильтрации по видимости.
- Для всех трёх сеток использовать `items[].status` из каталога. В production
  отображать `published`, в development показывать также `draft`.
- В корне `content/pages/services.json` заменить `copyApproved` на обязательный
  `status` со значениями `draft` и `published`. Удалить `copyApproved` из
  карточек.
- Для `/services/` выставлять `noindex` при `status: "draft"` страницы. При
  `status: "published"` страница не выставляет этот метатег. Правило одинаково
  для обоих режимов и любого числа видимых карточек.
- Статус страницы управляет её метатегом. Видимость карточек определяет статус
  услуг. Сохранить правила `robots.txt` и правила индексации отдельных страниц
  услуг.
- Сохранить тексты и общие кнопки секций, корневой `copyApproved` блока
  `introduction`, содержимое и проверки статей услуг и контракт карточек внутри
  статей.
- Сохранить существующие значения статусов и источников статей при миграции.

## Execution

- [x] В начале исполнения перенести задачу в `todo` и обновить индекс задач.
      Прочитать применимые разделы правил. Использовать `ponytail` и
      `astro-best-practices`.
- [ ] Подтвердить модель и reasoning исполнителя. Планировалась Sol.
      Сфокусированные проверки и обзор рассчитаны на Luna в рамках одного
      исполнителя или независимых поручений при наличии основания для них.
- [x] Экспортировать `ServiceCardConfig` из
      `src/types/features/services/serviceCard.ts`. Использовать
      `ServiceCardConfig[]` для всех трёх массивов `cards`.
- [x] Перенести `ServiceCatalogItem` в тот же файл и сохранить его как тип
      готовой карточки для `ServicesCatalog`. Наследовать напрямую от
      `ServiceCardConfig` и добавить `title: string`, `description: string`.
      Перенести импорты и удалить
      `src/types/features/services/serviceCatalog.ts`.
- [x] Добавить общую строгую схему входной карточки. Сохранить целую ширину 1–4
      для `introduction` и секции услуг и 1–12 для `/services/`. Высота во всех
      трёх контрактах остаётся положительным целым числом.
- [x] Хранить настройки CTA в `action` каждой карточки. Корневой `action` секции
      ведёт в каталог.
- [x] Переиспользовать одну сборку карточек во всех трёх загрузчиках. Идти по
      массиву оформлений и соединять каждую запись с услугой по `id`. Для
      видимости брать `visibleServices` из действующей политики. Явный подбор
      через `items` у секции должен дополнительно сужать видимый набор. Для
      проверки ссылок на услуги использовать полный набор, включая черновики.
      Валидация должна указать файл и ошибочный `id`.
- [x] В `ServicesSection.astro` выводить секцию при наличии собранных видимых
      карточек. В `/services/` передавать в `Layout` условие
      `servicesPage.status === "draft"` как `noindex`. Для пустого каталога
      выводить существующий `empty`.
- [x] Перенести подтверждённый статус существующей страницы из корневого
      `copyApproved`: `false` соответствует `draft`, `true` соответствует
      `published`. Текущий runtime, шаблон и базовая фикстура получают
      `status: "draft"`. Статусы карточек по старым флагам не переносить.
- [x] Согласованно мигрировать три runtime-файла, шаблоны и тестовые фикстуры.
      Удалить дубли `title` и `description`, сохранить `action` карточек.
      Сравнить старые тексты и адреса с каталогом по `id` до удаления. Во
      вступительном блоке заголовок «Световые буквы» у `vyveski` станет
      «Вывески», а «Согласование» у `soglasovanie-vyvesok` станет «Согласование
      вывесок». Описания обеих карточек взять из каталога. Сохранить их ID,
      порядок и оформление. Runtime хранится локально.
- [x] Проверить отрицательные сценарии схем, тесты загрузчиков и метаданные
      страницы. Обновить подготовку E2E-контента. Проверить одну опубликованную
      карточку на обычных маршрутах и многокарточную раскладку на приватной
      тестовой странице. Сохранить проверки геометрии, доступных имён,
      клавиатурной навигации и перехода по настоящему маршруту услуги.
- [ ] После правок выполнить `pnpm format`.
- [x] Выполнить форматирование и проверку runtime-контента по правилам проекта.
      Запустить целевые Vitest-тесты, `pnpm test:content-catalog`,
      `pnpm test:publication-policy` и затронутые E2E-сценарии.
- [ ] Для финальной приёмки выполнить `pnpm verify`.
- [x] Просмотреть diff и изменения runtime отдельно. В Handoff записать
      затронутые файлы, модели, результаты проверок и открытые вопросы.
- [ ] Перенести задачу в архив после прохождения критериев.

### Структура ServiceCardConfig

```ts
export interface ServiceCardConfig {
  id: string;
  width: number;
  height: number;
  image?: string;
  variant?: CardVariant;
  titleSize?: CardTitleSize;
  layout?: CardLayout;
  action?: CardAction;
}
```

`id` ссылается на запись услуги. `width` и `height` задают размеры в ячейках.
`action` задаёт подпись, адрес и необязательные стиль и доступное имя кнопки.

### Файлы для правки

#### Runtime и шаблоны

+-
`D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\content\sections\introduction.json`
Удалить дубли данных услуг и сохранить ID, порядок и оформление. +-
`D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\content\sections\introduction.json`
Обновить пример карточки под общий входной тип.

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\content\sections\services.json`
  Оставить в карточках ссылки по ID, оформление и настройки кнопок.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\content\pages\services.json`
  Установить корневой `status: "draft"`. Удалить оба уровня `copyApproved`.
  Сохранить порядок карточек и их оформление.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\content\sections\services.json`
  Обновить шаблон секции и добавить настройки CTA в карточку.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\content\pages\services.json`
  Задать `status: "draft"` и обновить формат входных карточек.

#### Типы, схемы, загрузчики и рендер

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\features\services\serviceCatalog.ts`
  Удалить после переноса модели рендера и обновления импортов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\features\services\serviceCard.ts`
  Экспортировать `ServiceCardConfig` и `ServiceCatalogItem`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\sections\introduction.ts`
  Описать `cards` как `ServiceCardConfig[]`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\services.ts`
  Описать входные карточки секции.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\site\services.ts`
  Объявить обязательный статус страницы и использовать входной тип карточки.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\features\services\serviceCard.ts`
  Добавить общую схему входной карточки для трёх сеток.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\introduction.ts`
  Применить общую схему. Сохранить требование к непустому массиву.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.ts`
  Применить новую схему к секции и сохранить проверки полноты и ссылок.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\site\services.ts`
  Проверять обязательный статус страницы и ширину карточек каталога. Убрать оба
  уровня `copyApproved`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.ts`
  Собирать карточки из данных услуги и оформления. Использовать публикационную
  политику.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\pages\services.ts`
  Валидировать ссылки каталога и собирать упорядоченный список видимых карточек.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\sections\introduction.ts`
  Применить общую сборку. Сохранить выход `visibleIntroductionCards`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\services\ServicesCatalog.astro`
  Обновить импорт `ServiceCatalogItem`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\services\ServicesSection.astro`
  Проверять наличие видимых карточек перед выводом секции.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\services\index.astro`
  Передавать в `Layout` значение `noindex` по статусу страницы.

#### Фикстуры и проверки

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\content\sections\introduction.json`
  Мигрировать настройки карточек и удалить старые несогласованные CTA.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\introduction.json`
  Обновить пример входного контракта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\introduction.ts`
  Проверить общий тип входной карточки.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\introduction.test.ts`
  Проверить размеры, дубли, непустой массив и отклонение удалённых полей.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\sections\introduction.test.ts`
  Проверить заголовок, описание и CTA по ID, порядок, изображение и видимость.

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\content\sections\services.json`
  Мигрировать входное оформление и настройки CTA каждой карточки.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\content\pages\services.json`
  Задать корневой `status: "draft"` и мигрировать оформление карточек.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\services.json`
  Задать различимые имена и описания для проверок подстановки и порядка.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\services.json`
  Синхронизировать пример контракта секции со строгой схемой.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\services.ts`
  Обновить положительные и отрицательные примеры секции.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\serviceCard.ts`
  Проверить входной тип карточки каталога и сохранить проверки модели рендера.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\features\services\serviceCard.test.ts`
  Проверить общую входную конфигурацию карточек.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\services.test.ts`
  Проверить полноту, дубликаты, неизвестные ID, оформление и удалённые поля.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\site\services.test.ts`
  Проверить обязательный `status`, допустимые значения, ширину, дубликаты и
  запрет `copyApproved`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\services.test.ts`
  Проверить порядок, поля из услуги, настройки CTA и режимы видимости.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\pages\services.test.ts`
  Проверить самостоятельный порядок каталога, свои изображения, видимость и
  неизвестный ID.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\services\ServicesSection.test.ts`
  Проверить пустой набор в production, отбор и вывод данных записи услуги.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\shellHomeLegal.test.ts`
  Проверить матрицу статуса страницы и наличия видимых карточек. Подтвердить,
  что режим сборки влияет на видимость карточек, а `noindex` зависит от статуса
  страницы.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\content\testPublicationPolicy.mjs`
  Привести синтетические записи услуги и статьи к текущему `status`. Скрипт ещё
  использует прежние флаги.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\scripts\e2e\prepareE2eContent.mjs`
  Удалить подстановку `copyApproved` для страницы и карточки. Сохранить статусы
  синтетической услуги и статьи.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\services.spec.ts`
  Проверить настройки CTA, поля услуги и отбор во всех трёх сетках. Сохранить
  проверки раскладки вступительного блока.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\responsive.spec.ts`
  Проверить многокарточную раскладку главной на приватной странице, сохранив
  проверки брейкпоинтов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\pages\servicesCatalog.astro`
  Добавить изолированный образец четырёхколоночной сетки главной для геометрии
  нескольких карточек. Сохранить сценарий каталога.

### Файлы для сверки

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\data\services.json`
  Источник названия, описания и статуса для runtime. Сверить пары по ID перед
  миграцией.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\data\services.json`
  Проверить согласованность ID с тремя шаблонами и контракт записи услуги.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\servicePublication.ts`
  Переиспользовать существующие правила видимости услуг.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\introduction\IntroductionSection.astro`
  Проверить рендер готовых карточек и общих кнопок блока.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\introduction\IntroductionSection.test.ts`
  Проверить, что готовые карточки по-прежнему рендерятся в порядке секции.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.astro`
  Проверить регрессию существующей карточки внутри статьи.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\services\[id].astro`
  Проверить действительные адреса CTA и публикацию страниц услуг.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\sitemap.xml.ts`
  Проверить текущие правила sitemap для отдельных статей услуг.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\e2e\e2eOverrides.json`
  Сверить синтетические статусы, используемые браузерной сборкой.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\.codex\TASKS.md`
  Обновить при переводе задачи в работу и при закрытии.

## Acceptance

- [x] Изменение `name` и `description` в записи услуги отражается во всех трёх
      сетках, где она выбрана. У каждой сохраняются изображение, размеры и
      оформление.
- [x] Все три массива используют `ServiceCardConfig[]`. Компонент сетки получает
      готовые `ServiceCatalogItem[]`.
- [x] Все три сетки используют `action` соответствующей карточки, в том числе её
      `href`. Без `action` CTA отсутствует. Общая кнопка секции по-прежнему
      открывает `/services/`.
- [x] Схемы принимают новые поля и отклоняют старые поля карточек, недопустимые
      размеры и дубликаты. Неизвестные ID завершают загрузку ошибкой, даже если
      карточка не видна. Пропуск карточки секции для зарегистрированной услуги
      тоже считается ошибкой.
- [x] Сетки сохраняют порядок собственных массивов. В production все три
      отображают только опубликованные карточки. В development видны
      опубликованные и черновые карточки.
- [x] Схема страницы `/services/` принимает только `draft` и `published` и
      отклоняет отсутствующий или недопустимый `status`.
- [x] Страница `draft` выставляет `noindex`, страница `published` его не
      выставляет. Результат одинаков в обоих режимах, с видимыми карточками и
      при пустом списке. При пустом списке выводится `empty`.
- [x] Runtime и фикстуры проходят строгую валидацию.
- [ ] Шаблоны проходят строгую валидацию.
- [x] Условия публикации статей услуг и проверки их содержимого проходят
      регрессию.
- [x] Фокус, адаптивная раскладка, ссылки и метаданные проверены.
- [ ] Все применимые проверки проходят, результаты записаны в Handoff.

## Handoff

In progress, 2026-12-16. One primary agent; no delegation. The runtime model ID
and reasoning effort were not exposed by this session.

- Migrated card inputs, templates and fixtures; service/article statuses and
  article sources remain unchanged. Runtime labels and links were compared
  before migration; only the two introduction cards named in Scope differ.
- Shared card assembly validates IDs before filtering, uses service content, and
  preserves each card's action, presentation and order.
- Passed: focused Vitest tests after fixes, type contracts, content catalog,
  publication policy, content-block fixtures, content boundaries, CSS scope,
  content invariants, Astro check, lint, runtime formatting check, and the
  services Playwright spec in Chromium, Firefox and WebKit (18 tests).
- `pnpm format` and `pnpm verify` fail on EPERM while scanning the pre-existing
  `output/task-423-negative-ndtusnm4` directory, even outside the sandbox.
  Changed files were formatted directly; do not mark the full gate passed.
- `pnpm test:coverage` passed 1,312 tests after the navigation fix;
  `pnpm verify:coverage` passed. `pnpm build` and `pnpm verify:quality` passed
  for 43 routes. When no service cards are visible, existing navigation targets
  `/services/` so links do not point at an absent home section.
- `pnpm test:e2e`: 746 passed, 10 skipped by the configured suite across
  Chromium, Firefox and WebKit. The complete `pnpm verify` gate still fails at
  `format:check` with EPERM on the directory above; a direct directory read
  succeeds, but Prettier cannot traverse it. The task was kept in todo at that
  point.
- Context7 documentation could not be reached; the official Astro component and
  routing guides were consulted directly.
- Follow-up: restored each card's `action` (`href`, `label`, `style`,
  `ariaLabel`) in all three grids. `ServiceCatalogItem` extends
  `ServiceCardConfig` directly; card actions do not depend on service `href`.
  Tests cover custom destinations, missing actions and distinct accessible names
  for the three grids. `pnpm format` and `pnpm verify` still stop on the
  existing EPERM above; focused tests, type checking, lint, Astro check, content
  checks, build, quality checks and the full coverage gate passed.
- The updated full Playwright matrix passed: 746 passed, 10 skipped. Its first
  attempt timed out starting the server during parallel checks; an isolated
  rerun passed. The complete `pnpm verify` remains blocked by EPERM.
- Evidence covers the shared card types, schema and loader in
  `src/types/features/services/serviceCard.ts`,
  `src/validation/features/services/serviceCard.ts` and
  `src/content/features/catalog/services.ts`, plus the three content files,
  their fixtures and the listed unit, integration and browser tests. The
  executor's exact model and effort were not exposed, so the planned routing
  cannot be confirmed. The strict-validation acceptance item remains open: the
  generic templates contain placeholders and were not validated as complete
  runtime content.
- Archived on 2026-12-16 at the user's explicit request. The unchecked items,
  including `pnpm format`, `pnpm verify` and template validation, remain open.
