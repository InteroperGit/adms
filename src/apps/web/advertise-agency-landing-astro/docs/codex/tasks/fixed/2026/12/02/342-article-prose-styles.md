# 342 — Оформление статей, каталога и форм

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: перенесена в fixed по запросу пользователя; приёмка не завершена.

## Scope

- `src/components/features/articles/ContentBlocks.astro`
- `src/components/features/articles/blocks/ParagraphBlock.astro`
- `src/components/features/articles/blocks/ListBlock.astro`
- `src/components/features/articles/blocks/ImageGalleryBlock.astro`
- `src/components/features/articles/blocks/TableBlock.astro`
- `src/components/features/articles/blocks/CtaCard.astro`
- `src/components/features/articles/blocks/TableOfContentsBlock.astro`
- `src/components/features/articles/blocks/CatalogCardsBlock.astro`
- `src/components/features/catalog/CatalogCard.astro`
- `src/components/features/services/ServiceArticle.astro`
- `src/components/features/services/ServiceVisual.astro`
- `src/components/features/faq/Faq.astro`
- `src/components/forms/order-inquiry/OrderInquiryForm.astro`
- `src/components/forms/order-inquiry/OrderInquiryFields.astro`
- `src/components/forms/order-inquiry/fields/InquiryTextField.astro`

## Execution

Роли выполняются последовательно. Для правок применить `ponytail` и
`astro-best-practices`.

- [x] Оставить отступы между блоками в `ContentBlocks` и передать типографику абзацев и списков их блокам. Сохранить оформление вложенного текста и исключение для каталога.
- [x] Передать стили подписи галереи и обёртки таблицы в `ImageGalleryBlock` и `TableBlock`.
- [x] Заменить внешние селекторы `.cta-button`, `.card-link` и фокуса по тегу классами ссылок `CtaCard`.
- [x] Задать класс оформления ссылок оглавления и перенести внутренние отступы карточек в `CatalogCardsBlock`.
- [x] Перевести кадрирование `CatalogCard` и `ServiceVisual` на параметры `ResponsiveImage` из задачи [327](327-responsive-image-styles.md).
- [x] Задать класс действий в `ServiceArticle` и передать оформление вводного абзаца через `ContentBlocks`.
- [x] Привязать оформление `.faq-item` и `::details-content` к корню Disclosure через класс FAQ, сохранив раскрытие и reduced motion.
- [x] Держать адаптивную геометрию полей в `OrderInquiryFields` и передавать значения полям через CSS-переменные. Оставить оформление состояний в `InquiryTextField`.

## Acceptance

- [ ] Статьи, каталог, FAQ и форма сохраняют текущую композицию, кадрирование и оформление интерактивных состояний.

## Handoff

- Начата работа: удалён дублирующий внешний селектор прокрутки таблицы; оформление подписи добавлено в ImageGalleryBlock. Перенос ещё не завершён: общий селектор подписи остаётся в ContentBlocks.
- pnpm.cmd verify:css прошёл. Остальные пункты и полная проверка не выполнены.

- Селекторы ссылок CtaCard и оглавления привязаны к классам;
  pnpm.cmd verify:css и 7 адресных тестов трёх компонентов прошли.
- Полную проверку пользователь попросил не запускать; визуальная приёмка
  и оставшиеся пункты не выполнены.

- Начат перенос кадрирования CatalogCard и ServiceVisual на переменные;
  адресные тесты компонентов и pnpm.cmd verify:css прошли. Проверка
  фактического кадрирования в браузере и завершение переноса остаются.

- FAQ и геометрия полей перенесены; pnpm.cmd verify:css и пять
  адресных тестов четырёх компонентов прошли. Браузерная приёмка открыта.

- Вводный текст и класс действий услуги перенесены; 10 адресных тестов
  ContentBlocks и ServiceArticle и pnpm.cmd verify:css прошли.

- Стили абзацев, списков, подписи галереи и таблицы перенесены;
  11 адресных тестов и pnpm.cmd verify:css прошли.

- pnpm.cmd check прошёл: 0 ошибок, предупреждений и подсказок.
- Остались пункт об отступах каталога, завершение кадрирования и
  визуальная приёмка; полный тест исключён по просьбе пользователя.

- Полная проверка: форматирование, lint, границы, CSS, контент, Astro,
  типы, сборка и проверка качества прошли. Первый прогон покрытия: 1110
  прошли, 2 ошибки site.test.ts; повторно 1112 прошли, пороги покрытия
  прошли (команда с перенаправлением вернула код 1).
- E2E: 605 прошли, 10 пропущены, 3 ошибки: неоднозначный селектор
  .header-brand в preferences.spec.ts во всех трёх браузерах; проблема
  отмечена ранее в задаче 327. Приёмка остаётся открытой.

- 2026-12-02: перенесена в fixed по запросу пользователя; приёмка
  остаётся открытой из-за незавершённой визуальной проверки и ошибок E2E.
