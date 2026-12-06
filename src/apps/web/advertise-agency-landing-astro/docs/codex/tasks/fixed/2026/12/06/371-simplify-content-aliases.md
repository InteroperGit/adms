# 371 — Упростить настройку алиасов контента

- **Исполнитель:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Тестер:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Ревьюер:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Использовать общее правило `@site-data` для фикстур Vitest и TypeScript.
- Сохранить импорты `@site-data/site/…` и их разрешение в Astro, сборке
  Playwright и Node-загрузчике тестов контента.
- Сохранить поддержку `SITE_CONTENT_ROOT` в Astro и изоляцию фикстур
  от рабочего контента.

## Execution

- [x] Прочитать правила workflow, стиля, контента, тестирования и приёмки.
      Применить ponytail и astro-best-practices. Этапы выполняет один агент
      последовательно с настройками ролей из заголовка.
- [x] Удалить отдельное правило для `@site-data/site` из `vitest.config.ts`,
      `tsconfig.json` и `tsconfig.type-contracts.json`.
- [x] Проверить порядок правил после слияния конфигураций в Vitest.
      Общее правило Vitest должно обработать `@site-data/site/…` раньше
      отдельного правила Astro.
- [x] Проверить diff, запустить `pnpm format` и выполнить проверки
      из раздела Acceptance.

## Acceptance

- [x] Тесты `site.test.ts` в `src/validation/site/` и
      `projectCatalog.test.ts` в `src/validation/catalog/` проходят.
      Оба пути разрешаются в `tests/fixtures/content/`.
- [x] `pnpm test:types`, `pnpm test:publication-policy` и `pnpm check`
      проходят.
- [x] В Astro и сборке Playwright алиас `@site-data/site` ведёт к
      `data/site/` внутри соответствующего корня. В Astro переопределение
      `SITE_CONTENT_ROOT` по-прежнему имеет приоритет.

## Handoff

- Удалены отдельные алиасы фикстур в Vitest и TypeScript.
- Прошли 15 целевых тестов, `pnpm test:types`,
  `pnpm test:publication-policy` и `pnpm check`.
- `pnpm verify`: 672 браузерных теста прошли, 10 пропущены, 5 упали.
  Предыдущие этапы прошли. Повторный запуск подтвердил все 5 ошибок.
  Четыре проверки Terra не совпали из-за округления размера шрифта
  в Firefox и WebKit. В WebKit ссылка не получила фокус по Tab.
  Ошибки исправлены и проверены повторным целевым запуском.
- Порядок алиасов проверен через `createVitest`: фикстуры стоят первыми.
- Сборка Playwright прошла. `SITE_CONTENT_ROOT` проверен в Astro-конфигурации.


- Исправлены проверки фокуса и округления CSS. Все 21 связанные проверки
  прошли в Chromium, Firefox и WebKit; после уточнения проверки фокуса
  она повторно прошла в трёх браузерах. ESLint изменённых тестов прошёл.
- По указанию пользователя полный набор повторно не запускался; результат
  предыдущего `pnpm verify` остаётся неуспешным.

