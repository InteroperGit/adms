# 340 — Форма заявки и её размещения

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 8 файлов, 13.1 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/features/articles/blocks/OrderFormBlock.astro`
- `src/components/forms/order-inquiry/fields/InquiryCaptcha.astro`
- `src/components/forms/order-inquiry/fields/InquiryConsent.astro`
- `src/components/forms/order-inquiry/fields/InquiryTextField.astro`
- `src/components/forms/order-inquiry/OrderInquiryFields.astro`
- `src/components/forms/order-inquiry/OrderInquiryForm.astro`
- `src/components/forms/OrderFormContainer.astro`
- `src/components/sections/order-inquiry/OrderInquirySection.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Сверить повтор адаптивных деклараций в форме, сетке полей и
      InquiryTextField.
- [ ] Оставить геометрию группы у OrderInquiryFields, состояние поля у поля.
- [ ] Проверить согласие, captcha и размещение в статье и на главной.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [inquiry/inquiryValidation](../../../../tests/e2e/inquiry/inquiryValidation.spec.ts)
  - [inquiry/inquiryDelivery](../../../../tests/e2e/inquiry/inquiryDelivery.spec.ts)
  - [inquiry/setupMode](../../../../tests/e2e/inquiry/setupMode.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Пустая, недопустимая и успешно отправленная форма на
      фикстурах, ошибки, порядок фокуса и оба места показа.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
