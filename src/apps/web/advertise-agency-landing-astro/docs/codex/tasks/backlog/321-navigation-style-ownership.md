# 321 — Десктопная и мобильная навигация

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 4 файлов, 16.8 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/navigation/DesktopNavigation.astro`
- `src/components/navigation/MobileBottomNav.astro`
- `src/components/navigation/NavLinks.astro`
- `src/components/site-shell/header/MobileMenuDialog.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [320](./320-header-style-ownership.md), [325](./325-interactive-primitives-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Выделить границу между размещением DesktopNavigation и стилями ссылок
      NavLinks.
- [ ] Проверить пересечения правил фокуса и hover.
- [ ] Сохранить адаптивность MobileBottomNav и локальные стили диалога с reduced
      motion.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [navigation/mobileDrawer](../../../../tests/e2e/navigation/mobileDrawer.spec.ts)
  - [responsive](../../../../tests/e2e/responsive.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Десктопные ссылки, активные якоря, мобильный диалог,
      Escape, возврат фокуса и нижнее меню.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
