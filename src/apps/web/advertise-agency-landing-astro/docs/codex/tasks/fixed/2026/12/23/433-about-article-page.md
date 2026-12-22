# 433 — Страница «О нас» на Article / ContentBlocks

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.2-sol`), reasoning: `medium`.

Status: fixed

## Scope

- Создать страницу `/about` для владельцев бизнеса. Показать, какие рекламные
  задачи агентство берёт на себя целиком и на каких работах можно увидеть его
  опыт.
- Собрать страницу на Article / ContentBlocks. Хранить тексты, метаданные и
  подборку проектов в редактируемом контенте. Использовать оформление сайта.
  Отдельный макет в Figma за пределами задачи.
- Показать все восемь направлений из каталога, путь от дизайна до монтажа
  вывески, число проектов из данных компании и до двух карточек проектов.
- Вести посетителя к действующей форме через кнопку «Обсудить проект». Работы
  по форме, написание статей о кейсах и публикация проектов за пределами задачи.

## Execution

- [x] Перед исполнением переместить задачу в `todo`. Применить
      [правила проекта](../../../../../rules/index.md) и навык `astro-best-practices`.
      Использовать роли из шапки. Первичный агент отвечает за итоговые проверки
      и передачу результата.
- [x] Подключить страницу и её контент по таблице файлов ниже. Прогнать MDX
      через существующий компилятор. Валидировать метаданные и нормализованные
      блоки до рендера. При отсутствии или ошибке обязательного файла вывести
      ошибку с путём к источнику. Проверить изоляцию fixture-сборки.
- [x] Собрать блоки в порядке из таблицы содержания ниже. Использовать общий
      `Article.astro` с заголовком «О нас», хлебными крошками и SEO-метаданными.
      Передать блоки в `ContentBlocks.astro`. Сохранить общий шаблон и темы.
- [x] Подключить пункт основного меню и sitemap. Проверить прямой маршрут,
      переход из мобильного меню и сохранение старого якоря `/#about`.
- [x] Проверить режимы публикации проектов и замену идентификаторов. Добавить
      синтетический контент для нужных сценариев. Выполнить проверку из
      [verification.md](../../../../../rules/verification.md) и записать результаты.
- [x] Просмотреть diff. В Handoff записать изменённые файлы, команды, результаты
      и путь, по которому редактор заменит карточки. Сверить оба чек-листа.

### Файлы реализации

Пути указаны от корня приложения.

| Путь | Действие |
| --- | --- |
| `data/content/data/articles/pages/about.mdx` | Создать статью. Указать `title`, `description` и блоки в разрешённом синтаксисе MDX. |
| `src/content/loaders/contentPaths.mjs` | Добавить корень статей страниц `pages` под `articlesRoot`. |
| `src/content.config.ts` | Зарегистрировать коллекцию статей страниц с изоляцией корня по примеру действующих коллекций. |
| `src/validation/articles/aboutArticle.ts` | Создать схему метаданных и проверку контракта статьи. Переиспользовать схему блоков из `src/validation/articles/contentBlocks.ts`. |
| `src/content/pages/about.ts` | Загрузить запись `about` из коллекции, принять скомпилированные блоки и вернуть проверенные данные для рендера. Подставить число проектов и применить правила видимости карточек. |
| `src/pages/about.astro` | Создать маршрут и передать данные в общий Article / ContentBlocks. |
| `data/content/data/site/settings/navigation.json` | Заменить ссылку пункта «О нас» в `menu` на `/about/`. |
| `src/pages/sitemap.xml.ts` | Добавить `/about/` по действующему правилу генерации URL. |
| `src/pages/_sitemap.xml.test.ts` | Проверить URL страницы при настроенном адресе сайта. |
| `tests/fixtures/content/site/articles/pages/about.mdx` | Добавить синтетическую статью для CI и E2E по образцу fixtures услуг и проектов. Проверить её попадание в подготовленный корень контента. |
| `tests/fixtures/content/site/settings/navigation.json` | Добавить переход на страницу для браузерной проверки. |
| `src/validation/articles/aboutArticle.test.ts` | Проверить корректные и ошибочные данные статьи. |
| `tests/e2e/content/about.spec.ts` | Проверить основной сценарий от перехода из меню до формы и доступность ссылок. |

### Содержание страницы

| Блок | Требование |
| --- | --- |
| Введение | H1 «О нас». Коротко описать комплексное оформление бизнеса от фасадной вывески до печатных материалов. Показать «Обсудить проект». |
| Услуги | Использовать четыре группы в указанном ниже порядке. Брать ссылки и названия из каталога. |
| Как работаем | Для вывесок показать этапы «Дизайн», «Подготовка документов для согласования», «Изготовление», «Монтаж». |
| Опыт | Взять текущий показатель `350+` из `site.company.stats` по записи «проектов». Добавить пояснение «проектов». Если показателя нет, пропустить его. |
| Примеры работ | Вывести `CatalogCardsBlock` с `catalog: "project"` и редактируемым списком `recordIds`. Показать название, изображение и ссылку из каталога. Рядом дать ссылку «Все проекты» на `/projects/`. |
| Следующий шаг | Повторить «Обсудить проект». Обе кнопки используют существующий блок ссылки и ведут к `/#order-inquiry`. |

Группы услуг и идентификаторы записей в порядке показа.

1. Фасад — `vyveski`, `soglasovanie-vyvesok`.
2. Интерьер и навигация — `interernye-logotipy`, `stendy-i-tablichki`.
3. Транспорт и рекламные материалы — `reklama-na-transporte`,
   `poligrafiya-24-7`, `suveniry`.
4. Запуск бизнеса — `upakovka-i-zapusk-biznesa`.

В исходный список проектов записать `shopping-center-entrance-lightbox` и
`coffee-shop-led-letters` в таком порядке. Это первые две записи каталога.
Обе имеют статус `draft`. Использовать действующую политику публикации.
В разработке вывести обе карточки. На публичном сайте вывести доступную
подборку из списка. Если доступных карточек нет, скрыть заголовок и сам список,
а ссылку «Все проекты» показать после остальных материалов. При одном доступном
проекте показать одну карточку. Для замены в будущем редактор правит
`recordIds` в `about.mdx`. Сохранять порядок списка. Маркетинговые результаты
добавляются после подготовки материалов о кейсах.

### Источники и компоненты для переиспользования

- `src/components/features/articles/Article.astro` и
  `src/components/features/articles/ContentBlocks.astro` — шаблон и рендер.
- `src/components/features/articles/blocks/CatalogCardsBlock.astro` — карточки.
- `src/content/loaders/mdxBlocks.mjs` — разрешённые MDX-блоки.
- `src/content/features/catalog/services.ts` и
  `data/content/data/site/data/services.json` — каталог услуг.
- `src/content/features/catalog/projects.ts`,
  `src/validation/policies/projectPublication.ts` и
  `data/content/data/site/data/projects.json` — подборка и видимость проектов.
- `src/content/site.ts` и `data/content/data/site/data/company.json` — показатель
  компании.
- `data/content/data/site/content/sections/about.json` — описание этапов.
- `src/components/sections/order-inquiry/OrderInquirySection.astro` — целевой
  якорь.
- `tests/integration/articlesContent.test.ts` и
  `scripts/content/verifyContentInvariants.mjs` — действующие проверки.
  Расширить применимую проверку, если новый тип статьи ещё не входит в обход.

## Acceptance

- [x] `/about` открывается напрямую и из основного меню. Старый якорь
      `/#about` открывает секцию главной. Страница имеет один H1, метаданные и
      канонический URL. Sitemap содержит `/about/` при наличии адреса сайта.
- [x] Видны четыре группы и ссылки на восемь услуг. Процесс описывает четыре
      этапа. Показатель берётся из данных компании. Обе кнопки ведут к форме.
- [x] В разработке видны две выбранные карточки. В публичной сборке карточки
      подчиняются политике публикации. Проверены сценарии с нулём, одной и
      двумя доступными карточками и замена идентификатора в MDX.
- [x] На телефоне и компьютере в светлой и тёмной темах читаются заголовки и
      карточки. Горизонтальная прокрутка ограничена областью карусели.
      Клавиатурой доступны меню, кнопки и ссылки. Фокус виден.
- [x] Выполнить `pnpm verify`, `pnpm test:content-catalog`,
      `pnpm test:content-blocks` и `pnpm test:publication-policy`.
      Проверить формат runtime-контента через `pnpm format:content:check`.
      Зафиксировать команды и результаты в Handoff.

## Status history

- 2026-12-22T23:53:53+03:00 — backlog. Создана задача по согласованным требованиям.
- 2026-12-23T00:03:21+03:00 — todo. Начато исполнение по запросу пользователя.
- 2026-12-23T01:23:07+03:00 — fixed. Реализация принята пользователем; elapsed
  development time: 0 days, 1 hour, 19 minutes.

## Handoff

- Реализованы `src/pages/about.astro`, page-collection, строгая схема,
  нормализация catalog IDs и publication filtering в `src/content/pages/`.
- Runtime MDX: `data/content/data/articles/pages/about.mdx`; fixture MDX:
  `tests/fixtures/content/site/articles/pages/about.mdx`. Выбранные project IDs
  редактируются в `recordIds`; production скрывает draft projects.
- Добавлены E2E-подготовка pages, `tests/e2e/content/about.spec.ts`, sitemap и
  обновлённые route/content contract tests.
- Прошли: `pnpm format:content:check`, `pnpm check`, `pnpm test:types`,
  `pnpm test:content-blocks`, `pnpm test:content-catalog`,
  `pnpm test:publication-policy`, `pnpm verify:boundaries`, targeted unit tests
  (626/626), integration tests (82/82), Chromium E2E (production/development,
  JS/no-JS), build, coverage (1354/1354; thresholds passed).
- `pnpm verify` остановился на `verify:quality`: существующие global links на
  draft service routes (`/services/vyveski/` и семь аналогичных) не имеют
  production HTML. Checker сообщает их на 404, home, About, services и legal
  pages. Это pre-existing publication/navigation mismatch; checker и policy не
  ослаблялись. Пользователь распорядился перевести задачу в `fixed` с этим
  зафиксированным ограничением.

