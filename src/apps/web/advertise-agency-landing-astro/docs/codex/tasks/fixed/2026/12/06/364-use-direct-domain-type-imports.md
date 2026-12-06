# 364. Перейти на прямые импорты доменных типов

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: todo

Замена импортов входит в [задачу 366](../fixed/2026/12/06/366-reorganize-domain-types.md).

## Scope

- Выполнить после задач [360](../fixed/2026/12/05/360-unify-home-content-types.md),
  [361](../fixed/2026/12/05/361-share-service-image-schema.md),
  [362](../fixed/2026/12/05/362-colocate-echarts-declarations.md) и
  [363](../fixed/2026/12/06/363-move-about-media-contract.md).
- Обновить импорты на целевые пути из задачи 366.
- Импортировать типы в исходниках и тестах напрямую из модулей их владельцев.
- Сохранить направление зависимостей и проверки соответствия схем типам.
- Сохранить форматы данных и поведение страниц.

## Execution

- [x] Перед реализацией прочитать [правила проекта](../../rules/index.md)
  и применить `ponytail`. При правках в `.astro` проверить правила для Astro
  и применить `astro-best-practices`. Выполнить роли из шапки последовательно,
  без делегирования.
- [x] Заменить импорты из `@/types` прямыми импортами типов, в том числе
  в `schemaCompatibility.ts` и `imageGallery.ts` в фикстурах типов.
- [x] Удалить `src/types/index.ts` и
  `tests/fixtures/content/type-contracts/index.ts`, проверяющий реэкспорты.
- [x] Запустить `pnpm test:types` и `pnpm verify:boundaries`.
- [ ] После ревью запустить `pnpm verify` для всей серии задач.
- [x] Запустить `pnpm format:check`, `pnpm lint` и `pnpm check`. Использовать
  результаты прежних запусков этих команд, если их входы не изменились.
- [ ] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [x] Поиск по исходникам и тестам не находит импортов из `@/types`.
- [x] Проверки соответствия схем доменным типам проходят.
- [ ] Полный `pnpm verify` проходит, результаты записаны в Handoff.

## Handoff

Прямые импорты уже выполнены. Оба файла реэкспортов уже удалены.
Изменён файл задачи. Роли выполнены последовательно, без делегирования.
Модель и reasoning текущего сеанса не доступны для проверки.
Правки `.astro` не потребовались.

Поиск импортов из корневого `@/types` не нашёл совпадений.
`pnpm test:types`, `pnpm verify:boundaries`, `pnpm format:check`,
`pnpm lint` и `pnpm check` прошли в составе `pnpm verify`.
Первый полный запуск остановился на `test:coverage`: 1184 теста прошли,
один тест `aboutMedia.test.ts` превысил тайм-аут 5000 мс. Отдельный запуск
`pnpm exec vitest run src/content/sections/aboutMedia.test.ts` прошёл: 2 теста.
Повторный `pnpm verify` остановлен пользователем во время `test:coverage`.
Полная проверка и итоговое ревью остаются открытыми.
