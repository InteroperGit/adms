# 364. Перейти на прямые импорты доменных типов

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: backlog

## Scope

- Выполнить после задач [360](360-unify-home-content-types.md),
  [361](../fixed/2026/12/05/361-share-service-image-schema.md),
  [362](../fixed/2026/12/05/362-colocate-echarts-declarations.md) и
  [363](363-move-about-media-contract.md).
- Перевести исходники и тесты на импорты типов из модулей их владельцев.
- Сохранить направление зависимостей и проверки соответствия схем типам.
- Сохранить форматы данных и поведение страниц.

## Execution

- [ ] Перед реализацией прочитать [правила проекта](../../rules/index.md)
  и применить `ponytail`. Проверить правила
  для Astro и применить `astro-best-practices` при правках в `.astro`.
  Выполнить роли из шапки последовательно, без делегирования.
- [ ] Заменить импорты из `@/types` прямыми импортами типов, в том числе
  в `schemaCompatibility.ts` и `imageGallery.ts` в фикстурах типов.
- [ ] Удалить `src/types/index.ts` и
  `tests/fixtures/content/type-contracts/index.ts`, проверяющий реэкспорты.
- [ ] Запустить `pnpm test:types` и `pnpm verify:boundaries`, затем
  после ревью запустить `pnpm verify` для всей серии задач.
- [ ] Проверить форматирование, линт и типы командами
  `pnpm format:check`, `pnpm lint` и `pnpm check`. Переиспользовать
  результаты тех же команд, если их входы не изменились.
- [ ] Проверить итоговый diff, сверить критерии приёмки и заполнить Handoff.

## Acceptance

- [ ] Поиск по исходникам и тестам не находит импортов из `@/types`.
- [ ] Проверки соответствия схем доменным типам проходят.
- [ ] Полный `pnpm verify` проходит, результаты записаны в Handoff.

## Handoff

При выполнении записать изменённые файлы, фактические модели и reasoning,
команды и результаты проверок, ограничения и оставшиеся действия.
