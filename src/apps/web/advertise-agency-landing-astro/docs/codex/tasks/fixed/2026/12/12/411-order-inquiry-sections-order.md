# 411. Поменять порядок секций в InquiryForm

- **Executor:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: fixed (archived by user instruction; outstanding checks remain)

## Scope

- В `OrderInquiryForm` показывать секцию «Как с вами связаться» перед
  секцией «Что вам нужно».
- Перенумеровать секции после перестановки: контактная секция получает номер
  `1`, секция с деталями заявки получает номер `2`.
- Сохранить текущие заголовки, поля, имена и идентификаторы полей, состояния
  `disabled`, согласие, CAPTCHA, отправку и обработку ошибок.
- Не менять общий API `OrderForm`, форму `LedLettersForm`, runtime-контент,
  серверный контракт или конфигурацию.

## Execution

### Подготовка

- [x] Перенести задачу в `todo` перед началом реализации и обновить индекс
      задач.
- [x] Прочитать применимые разделы `workflow`, `code-style`, `design`,
      `testing` и `verification`, а также инструкции `astro-best-practices`,
      `ponytail` и STE80 Humanizer.
- [x] Выполнять работу последовательно без делегирования.

### Компоненты и тесты

- [x] Изменить порядок `InquiryContactFields` и `InquiryDetailsFields` в
      `src/components/forms/order-inquiry/OrderInquiryForm.astro`.
- [x] Обновить номера в `InquiryContactFields.astro` и
      `InquiryDetailsFields.astro`.
- [x] Обновить colocated-тесты формы и обоих блоков, чтобы они проверяли новый
      порядок и нумерацию.
- [x] Запустить `pnpm format` перед проверками.
- [x] Запустить focused component tests для изменённых компонентов и
      `pnpm check`.
- [ ] Проверить полный diff, кодировку и отсутствие изменений вне области
      задачи.
- [x] Записать команды, результаты и ограничения в Handoff.

## Acceptance

- [x] В отрендеренной `OrderInquiryForm` блок «Как с вами связаться» идёт
      перед блоком «Что вам нужно».
- [x] Контактная секция отображает номер `1`.
- [x] Секция с деталями заявки отображает номер `2`.
- [ ] Все прежние поля, подписи, `name`/`id`, `disabled`, согласие и кнопка
      отправки сохраняются.
- [x] `OrderForm.astro` и `LedLettersForm.astro` сохраняют прежнее поведение.
- [x] Компонентные тесты подтверждают порядок и номера секций.
- [x] `pnpm format`, focused component tests и `pnpm check` проходят.
- [x] Handoff содержит изменённые файлы и результаты проверок.

## Handoff

Проверки: `pnpm format` и `pnpm check` прошли; focused Vitest для
`OrderInquiryForm`, `InquiryContactFields` и `InquiryDetailsFields` прошёл
(3 файла, 4 теста). Encoding check прошёл для 75 файлов. Финальный Git diff и
статус не удалось получить: Git отклонил каталог из-за `dubious ownership`, в
том числе при передаче локального `safe.directory`. Изменённые пути не сверены
через Git, поэтому сохранность всех прежних полей и отсутствие изменений вне
области задачи не подтверждены. По прямому указанию пользователя задача
перенесена в `fixed` без дополнительных тестов и изменений исходного кода;
оставшиеся критерии сохранены незакрытыми. Фактическая модель: Codex;
делегирования не было.
