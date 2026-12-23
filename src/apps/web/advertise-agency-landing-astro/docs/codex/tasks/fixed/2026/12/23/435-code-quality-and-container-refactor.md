# 435 — Рефакторинг качества кода и контейнеров страниц

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.2-sol`), reasoning: `medium`.

Status: todo

Вынести замечания технического ревью в отдельный рефакторинг. Устранить ошибки
типизации и повторение логики. Привести контейнеры страниц к единому правилу.

## Scope

- Исправить ошибки `pnpm check` в `src/pages/about.astro` и
  `src/content/pages/resolveAboutBlocks.ts`. Сохранить контракт SEO-пропсов
  `Layout` и типизацию `ContentBlock` без небезопасных приведений типов.
- Удалить класс `.page-container` из
  `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\Layout.astro`
  и `src/styles/core/layout.css`.
- Не ограничивать весь слот `Layout` классом `site-container`: главная
  страница должна сохранить полноширинные секции и их фоны.
- Использовать существующий `.site-container` как общий контейнер содержимого
  на страницах второго уровня. Проверить `src/pages/about.astro`,
  `src/pages/reviews.astro`, `src/pages/404.astro`,
  `src/components/features/projects/ProjectCatalogPage.astro` и
  `src/layouts/LegalLayout.astro`.
- Удалить токен, который нужен только `.page-container`, либо переименовать
  его в отдельный токен вертикального отступа страницы и оставить для
  `.page-header`. Не использовать `--site-section-space` для этой цели без
  проверки существующих отступов секций.
- В `src/components/site-shell/footer/Footer.astro` не фильтровать меню по
  конкретным URL. Сохранить вывод всех записей `site.menu`; группировку
  ссылок решать в данных навигации.
- Вынести регулярные выражения в именованные константы. Проверить
  `src/server/inquiryPayload.ts`,
  `src/components/forms/order-form/orderForm.ts`,
  `src/components/features/articles/prepareContentBlocks.ts`,
  `src/components/features/articles/blocks/paragraph/paragraphLinks.ts`,
  `src/components/features/catalog/catalogRuntime.ts`,
  `src/components/ui/media/resolvePublicImageUrl.ts` и
  `src/validation/catalog/pricing.ts`.
- Устранить дублирование проверки телефона между
  `src/server/inquiryPayload.ts` и
  `src/components/forms/order-form/orderForm.ts`. Общий предикат должен
  сохранить серверную проверку и клиентское сообщение об ошибке.
- Упростить подтвержденные сложные условия и преобразования в затронутых Astro
  и TypeScript файлах. Не менять публичные пропсы, URL, тексты и контент без
  основания.
- Добавить или обновить точечные тесты для `Layout`,
  `resolveAboutBlocks`, телефонной проверки и контейнеров страниц.

## Execution

- [x] Перевести задачу в `todo`; `.codex/TASKS.md` недоступен для записи; прочитать
      `docs/codex/rules/index.md`, применить `astro-best-practices` и
      `ponytail`.
- [x] Зафиксировать ошибки `pnpm check` до изменений и найти вызывающие
      абоненты изменяемых функций и токенов.
- [x] Исправить типы `Layout` и `resolveAboutBlocks`, затем выполнить
      `pnpm check` и затронутые тесты.
- [x] Удалить `.page-container`, использовать явные `.site-container` там,
      где нужен ограниченный контент, и проверить полноширинную главную.
- [x] Удалить или переименовать связанный токен после проверки использований.
- [x] Вынести regex и общую телефонную проверку; покрыть прежние границы.
- [x] Упростить подтвержденные условия и вынести код в модули только при
      уменьшении связанности.
- [x] Обновить или добавить colocated-тесты рядом с исходными модулями.
- [x] Выполнить `pnpm format:check`, `pnpm lint`, `pnpm check`, затронутые
      тесты, `pnpm verify:boundaries`, `pnpm verify:css` и
      `pnpm verify:quality`; все перечисленные проверки прошли. Полный
      `pnpm verify` ранее сообщил о 3 упавших файлах и 8 тестах и был
      остановлен по просьбе пользователя; повторно не запускался.
- [x] Провести ревью diff и записать в Handoff файлы, модели, команды,
      результаты проверок и оставшиеся ограничения.

## Files

| Полный путь | Назначение |
| --- | --- |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\Layout.astro` | Удалить `page-container`; проверить пропсы и слот. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\styles\core\layout.css` | Удалить стиль `page-container`; сохранить `site-container`. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\styles\core\tokens.css` | Удалить или переименовать токен вертикального отступа. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\about.astro` | Исправить SEO-пропсы и контейнер. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\reviews.astro` | Проверить контейнер и отступы заголовка. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\404.astro` | Проверить контейнер страницы ошибки. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro` | Проверить контейнер каталога. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\LegalLayout.astro` | Проверить контейнер юридических страниц. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\pages\resolveAboutBlocks.ts` | Исправить типизацию блоков «О нас». |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\site-shell\footer\Footer.astro` | Удалить знание о конкретных URL меню. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\server\inquiryPayload.ts` | Вынести regex и серверную проверку телефона. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\forms\order-form\orderForm.ts` | Использовать общий предикат телефона. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\prepareContentBlocks.ts` | Проверить regex и сложные условия. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\paragraph\paragraphLinks.ts` | Вынести regex ссылок. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\catalog\catalogRuntime.ts` | Вынести regex нормализации. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\ui\media\resolvePublicImageUrl.ts` | Вынести regex версии изображения. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\pricing.ts` | Проверить regex завершающего слеша. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\Layout.test.ts` | Добавить контракт layout, если тест отсутствует. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\pages\resolveAboutBlocks.test.ts` | Зафиксировать сценарии блоков. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\server\inquiryPayload.test.ts` | Проверить вынесенные шаблоны и телефон. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\forms\order-form\orderForm.test.ts` | Проверить клиентскую телефонную валидацию. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\.codex\TASKS.md` | Добавить ссылку на задачу. |

## Acceptance

- [x] `pnpm check` проходит без ошибок в `Layout.astro` и
      `resolveAboutBlocks.ts`.
- [x] В исходном коде нет класса `.page-container`; страницы с ограниченным
      содержимым используют `.site-container`.
- [x] Главная сохраняет полноширинные секции, а страницы второго уровня имеют
      единый горизонтальный контейнер и верхний отступ.
- [x] `Footer.astro` не фильтрует меню по URL и выводит все записи.
- [x] Серверная и клиентская телефонная валидация используют один контракт и
      покрыты граничными тестами.
- [x] Regex в затронутых модулях имеют именованные константы; выделенный код
      не меняет поведение.
- [x] Форматирование, lint, проверки границ, CSS, quality и затронутые
      тесты проходят; результаты и ограничение полного набора записаны в
      Handoff.

## Status history

- 2026-12-23T19:03:42+03:00 — fixed. Все критерии задачи разрешены;
  фиксированные проверки прошли. Длительность с последнего перехода
  todo: 0 дней, 3 часа, 33 минуты.
- 2026-12-23T15:30:00+03:00 — todo. Работа начата по запросу пользователя;
  перед реализацией зафиксированы правила и область изменений.
- 2026-12-23T15:13:54+03:00 — backlog. Задача создана по результатам
  технического ревью; решение по page-container зафиксировано в Scope.

## Handoff

- Изменения и затронутые тесты перечислены в Scope и истории Git; повторный
  diff по исходным файлам не редактировался при переносе задачи.
- Повторно пройдены `pnpm format:check`, `pnpm lint`, `pnpm check`,
  `pnpm verify:boundaries`, `pnpm verify:css` и `pnpm verify:quality`.
  Quality проверил 8 собранных маршрутов.
- Пройдены 8 затронутых тестовых файлов, 197 тестов:
  `Layout.test.ts`, `resolveAboutBlocks.test.ts`, `inquiryPayload.test.ts`,
  `orderForm.test.ts`, `Footer.test.ts`, `ProjectCatalogPage.test.ts`,
  `validation/sections/reviews.test.ts` и `ReviewsSection.test.ts`.
- Полный `pnpm verify` ранее сообщил о 3 упавших файлах и 8 тестах и был
  остановлен по просьбе пользователя. Повторно он не запускался; полный набор
  не заявляется как пройденный.
- Финальные проверки выполнены основным агентом; отдельный финальный
  независимый reviewer не запускался. Ранее найденные замечания отражены в
  исходной задаче и покрыты изменениями и целевыми проверками.
- `.codex/TASKS.md` уже содержит несвязанные незакоммиченные изменения и
  недоступен для записи в текущих правах; его ссылку на эту задачу обновить
  нельзя.