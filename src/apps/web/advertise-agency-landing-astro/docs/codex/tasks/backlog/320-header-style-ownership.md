# 320 — Шапка, бренд и быстрые контакты

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 6 файлов, 23.8 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/site-shell/branding/Brand.astro`
- `src/components/site-shell/branding/Logo.astro`
- `src/components/site-shell/contacts/Address.astro`
- `src/components/site-shell/contacts/Call.astro`
- `src/components/site-shell/header/Header.astro`
- `src/components/site-shell/header/HeaderMenuOpener.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [325](./325-interactive-primitives-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Проверить `.header-layout` и настройки дочерних адреса, звонка и меню.
- [ ] Оставить размещение в Header, отдать иконки и внутренние состояния
      владельцам.
- [ ] Сверить узкий порог 374 px бренда и логотипа, размеры целей и слои.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [responsive](../../../../tests/e2e/responsive.spec.ts)
  - [navigation/headerSettings](../../../../tests/e2e/navigation/headerSettings.spec.ts)
  - [navigation/contactMenu](../../../../tests/e2e/navigation/contactMenu.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Шапка при прокрутке и на границах ширин, видимость и
      порядок действий, hover и фокус.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
