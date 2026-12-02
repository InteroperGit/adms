# 324 — Настройки темы и cookie

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 4 файлов, 28.7 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/cookies/CookieBanner.astro`
- `src/components/site-shell/preferences/Settings.astro`
- `src/components/site-shell/preferences/ThemeInit.astro`
- `src/components/site-shell/preferences/ThemeToggle.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [325](./325-interactive-primitives-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Сверить селектор исключения Tooltip в Settings, hover и состояния иконок
      ThemeToggle.
- [ ] Проверить применение токенов CookieBanner при системном и явном выборе.
- [ ] Использовать ThemeInit как точку сверки начального применения темы.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [preferences/preferences](../../../../tests/e2e/preferences/preferences.spec.ts)
  - [navigation/headerSettings](../../../../tests/e2e/navigation/headerSettings.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Три режима темы, повторное открытие настроек,
      согласие, закрытие и сохранение выбора.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
