# Codex Task Handoff

Updated: 2026-12-12

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

Нет активных задач.

## Deferred tasks

- [411. Поменять порядок секций в InquiryForm](../docs/codex/tasks/backlog/411-order-inquiry-sections-order.md).
  Backlog. Сначала показывать контактные поля, затем детали заявки; обновить
  нумерацию и компонентные тесты.
- [409. Объединить обработчик форм и SmartCaptcha в OrderForm](../docs/codex/tasks/backlog/409-unify-order-form-handler-and-captcha.md).
  Backlog. Перенести общий обработчик и CAPTCHA в `forms/order-form/`.
- [408. Требовать email или телефон в форме заявки](../docs/codex/tasks/backlog/408-inquiry-contact-method.md).
  Backlog. Нужно согласовать групповую клиентскую и серверную проверку
  контактных полей.

## Recent completed work

- [404. Разместить форму световых букв в двух колонках](../docs/codex/tasks/fixed/2026/12/12/404-led-letters-form-layout.md).
  Перенесена в `fixed` по указанию пользователя без тестов; прежний полный
  браузерный прогон имел 11 ошибок.
- [407. Вынести таблицу в UI и использовать её для данных диаграммы](../docs/codex/tasks/fixed/2026/12/11/407-extract-table-ui.md).
  Перенесено по указанию пользователя без повторного прогона тестов. В handoff
  записан сбой coverage и незавершённые финальные проверки.

## Task index

- [Active tasks](../docs/codex/tasks/todo/)
- [Deferred tasks](../docs/codex/tasks/backlog/)
- [Completed tasks](../docs/codex/tasks/fixed/) use `YYYY/MM/DD/`.
- [Project rules](../AGENTS.md) and [workflow](../docs/codex/rules/workflow.md)
