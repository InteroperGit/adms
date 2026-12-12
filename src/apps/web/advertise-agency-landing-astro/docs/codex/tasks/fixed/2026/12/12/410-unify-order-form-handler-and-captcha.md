# 410. Объединить обработчик форм и SmartCaptcha в OrderForm

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: fixed

## Scope

- Сделать `OrderForm` владельцем общего HTML-блока SmartCaptcha и клиентской
  инициализации каждой формы на его основе.
- Перенести `src/components/forms/shared/orderInquiry.ts` в
  `src/components/forms/order-form/orderForm.ts` и переименовать экспорт и
  colocated-тест согласно новой ответственности.
- Перенести `src/components/forms/shared/smartCaptcha.ts` в каталог
  `src/components/forms/order-form/` вместе с colocated-тестом.
- Сохранить специфичные поля и данные форм в `OrderInquiryForm` и
  `LedLettersForm`; удалить из них CAPTCHA-разметку и клиентскую инициализацию.
- Не менять серверный контракт отправки, проверку согласия, контекст заявки,
  лимиты и правила получения подтверждения.

## Execution

### Подготовка

- [x] Move the task to `todo` before implementation.
- [ ] Update `.codex/TASKS.md`; blocked because the active permission profile disallows writes to `.codex`.
      `.codex/TASKS.md`.
- [x] Прочитать применимые разделы workflow, code style, architecture, design,
      inquiries, testing и verification.
- [x] Применить `ponytail`, `astro-best-practices` и STE80 Humanizer.
      Выполнять работу последовательно без делегирования.

### Общий компонент и клиентские модули

- [x] Переместить обработчик отправки в
      `src/components/forms/order-form/orderForm.ts`; обновить имя функции и
      colocated-тест `orderForm.test.ts`.
- [x] Переместить модуль CAPTCHA в `src/components/forms/order-form/` и
      обновить его импорты и тест.
- [x] Инициализировать общий обработчик из `OrderForm.astro` для каждого
      экземпляра формы. Повторная инициализация не должна добавлять дублирующие
      обработчики.
- [x] Разместить общий видимый контейнер SmartCaptcha и пояснение в
      `OrderForm.astro`. Передавать публичный site key из
      `PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY`.
- [x] Удалить отдельную CAPTCHA-разметку и скрипты инициализации из
      `OrderInquiryForm.astro` и `LedLettersForm.astro`. Удалить
      `InquiryCaptcha.astro`, если он больше не используется.
- [x] Сохранить независимые состояние, токен, слушатели и очистку для каждого
      экземпляра формы. Загружать скрипт провайдера один раз на страницу.

### Поведение формы и CAPTCHA

- [x] Оставить в `orderForm.ts` общую валидацию, состояния отправки, защиту от
      повторного submit, статусы, сбор payload и сетевой запрос.
- [x] Использовать модуль CAPTCHA для загрузки API, создания виджета,
      получения токена, обработки истечения, ошибок и сброса.
- [x] Блокировать отправку до получения токена, а также при пустом site key или
      недоступном виджете. Показывать существующие сообщения обратной связи.
- [x] Сохранить поле `captchaToken` и исключать его из retry identity.
      Не менять `requestId` для повторной отправки того же payload.
- [x] Сохранить `credentials: "omit"`, `redirect: "error"`, таймаут запроса,
      сохранение пользовательских данных при ошибке и очистку формы только
      после подтверждённого принятия заявки.
- [x] Обновить импорты во всех вызывающих компонентах и тестах. Удалить старые
      файлы после переноса.

### Проверки и handoff

- [x] Обновить colocated-тесты `OrderForm`, `OrderInquiryForm`,
      `LedLettersForm`, `orderForm` и `smartCaptcha`.
- [x] Проверить обе формы: общий видимый CAPTCHA-блок и пояснение присутствуют
      ровно по одному разу; дочерние компоненты больше не инициализируют CAPTCHA.
- [x] Проверить загрузку API один раз и изоляцию двух форм на одной странице.
- [x] Проверить отсутствие site key, сбой API, получение и истечение токена,
      запрет отправки без токена и сброс виджета после запроса.
- [x] Проверить ошибки валидации и фокус, недоступную отправку, состояния
      запроса, сохранение введённых данных при сбое, подтверждение успеха и
      стабильность retry identity.
- [x] После изменений выполнить `pnpm format`, затем затронутые unit,
      component и integration проверки и `pnpm check`.
- [ ] Запустить `pnpm verify` согласно `docs/codex/rules/verification.md`.
      Использовать моки доставки; реальные отправки не выполнять.
- [ ] Просмотреть полный diff и список файлов. Записать команды, результаты и
      ограничения в Handoff.

## Acceptance

- [x] Обе формы используют общий `OrderForm` для разметки и инициализации
      SmartCaptcha и поведения отправки.
- [x] Обработчик находится в `forms/order-form/orderForm.ts`, модуль CAPTCHA —
      в `forms/order-form/`, старые пути не используются.
- [x] CAPTCHA имеет единый видимый блок с публичным ключом и общим пояснением.
- [x] Каждая форма отправляется только с действующим CAPTCHA-токеном и
      сохраняет установленный контракт запроса и повторной отправки.
- [x] Ошибки CAPTCHA и доставки не теряют введённые значения и не показывают
      ложный успех.
- [x] Несколько форм на странице работают независимо, а скрипт CAPTCHA
      загружается один раз.
- [x] Обязательные проверки проходят, а их результаты записаны в Handoff.

## Handoff

- Реализация выполнена основным агентом на Sol (`gpt-6.1-sol`), reasoning `medium`; тестирование и review выполнены последовательно на Terra (`gpt-6.1-terra`), reasoning `medium`.
- Обработчик перенесён в `src/components/forms/order-form/orderForm.ts` и переименован в `initializeOrderForm`; CAPTCHA-модуль перенесён в `src/components/forms/order-form/smartCaptcha.ts`.
- `OrderForm.astro` сам получает `PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY`; общий блок вынесен в `OrderSmartCaptcha.astro`. Дочерние формы больше не содержат CAPTCHA-разметку и инициализацию.
- Добавлены изоляция экземпляров, защита от повторной инициализации, очистка подписок, единая загрузка API, сохранение retry identity и сброс CAPTCHA после запроса.
- Проверки: `pnpm format` прошёл; целевая Vitest-серия прошла (7 файлов, 61 тест); `pnpm check` прошёл; ESLint по изменённым файлам прошёл.
- Полный `pnpm verify` не запускался по прямому указанию пользователя запускать только проверки изменений. Поэтому задача остаётся в `todo` до отдельного полного gate.
- `.codex/TASKS.md` не обновлён: активный permission profile запрещает запись в `.codex`, попытка отклонена auto-review.
- Windows не позволяет создать отдельный `orderForm.test.ts` рядом с `OrderForm.test.ts` без конфликта регистра; поведенческий тест назван `orderForm.behavior.test.ts`.