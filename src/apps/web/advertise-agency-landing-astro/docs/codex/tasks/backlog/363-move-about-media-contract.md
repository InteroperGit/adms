# 363. Перенести тип медиа раздела «О компании»

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: backlog

## Scope

- Хранить контракт медиа раздела «О компании» в `src/types/aboutMedia.ts`.
- Сохранить форму элемента медиа, включая `status` и `provenance`.
- Сохранить форматы данных и поведение страниц.

## Execution

- [ ] Перед реализацией прочитать [правила проекта](../../rules/index.md)
  и применить `ponytail`. Выполнить роли из шапки последовательно,
  без делегирования.
- [ ] Определить `AboutMediaItem` через прямое расширение
  `CarouselItem<string>` и удалить прежнее определение из `imageCarousel.ts`.
- [ ] Сохранить в `src/types/index.ts` реэкспорт под именем `MediaItem`
  до задачи 364. В `schemaCompatibility.ts` проверять `AboutMediaItem`
  напрямую против вывода `mediaItemSchema`.
- [ ] Запустить `pnpm test src/validation/aboutMedia.test.ts`,
  `pnpm test src/content/sections/aboutMedia.test.ts` и `pnpm test:types`.
- [ ] Проверить форматирование, линт и типы командами
  `pnpm format:check`, `pnpm lint` и `pnpm check`. Переиспользовать
  результаты тех же команд, если их входы не изменились.
- [ ] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [ ] Общий контракт карусели больше не содержит тип медиа раздела.
- [ ] Форма данных и проверка `SameContract` сохранены, тесты проходят.

## Handoff

При выполнении записать изменённые файлы, фактические модели и reasoning,
команды и результаты проверок, ограничения и оставшиеся действия.
