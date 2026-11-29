# 296 - Устранить ошибки SITE_MODE в тестах и проверке покрытия

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Статус:** fixed.

## Scope

- Выяснить причину ошибок загрузки `SITE_MODE` в Vitest без заданной переменной
  и восстановить корректную работу тестов и проверки покрытия.
- Сверить resolver и конфигурацию тестов с действующим контрактом режима сайта,
  включая описанный в задаче 294 приоритет окружения, настройки и production по
  умолчанию; установить источник расхождения до изменения поведения.
- Сохранить проверку недопустимых значений и обоих режимов, границы публикации
  и изоляцию fixtures.
- Проверить потребителей `SITE_MODE` и исправить их тесты или `tests/setup.ts`,
  чтобы поведение `development` и `production` проверялось независимо;
  общий режим по умолчанию не заменяет явные проверки различий режимов.
- Разобрать ошибку demo image в тесте цен, обнаруженную с заданным режимом;
  устранить её при связи с задачей или зафиксировать отдельный блокер.
- Не изменять runtime-контент ради прохождения тестов и не ослаблять проверки
  покрытия, публикации, валидации или безопасности.

## Execution

Применить `ponytail`, правила workflow, architecture, content, testing и
verification; при необходимости использовать один сеанс для всех ролей.

- [x] Изучить `src/content/siteMode.ts`, его тесты и потребителей,
      `vitest.config.ts`, `tests/setup.ts`, fixtures и контракт задачи 294.
- [x] Воспроизвести ошибки без `SITE_MODE`, уточнить приоритет значений и
      установить, какие сбои следуют из отсутствия режима.
- [x] Исправить причину и обновить затронутые тесты, конфигурацию и документы.
- [x] Проверить отсутствующее, пустое, допустимое и недопустимое значение,
      оба режима и приоритеты по принятому контракту.
- [x] Проверить каждый затронутый режимом контракт: видимость демо-контента,
      публикацию, интеграции и формы; добавить недостающие независимые
      сценарии для обоих режимов и проверить изоляцию настроек между тестами.
- [x] Проверить и при необходимости исправить `tests/setup.ts`, чтобы базовый
      режим не скрывал зависимость тестов от локального `.env` или друг друга.
- [x] Проверить ошибку demo image с заданным режимом и записать решение либо
      отдельную причину блокировки.
- [x] После правок запустить `pnpm format`, focused tests и обязательный
      `pnpm verify`, включая coverage и браузерную матрицу.
- [x] Проверить diff и границы данных, записать команды, результаты, модели,
      оставшиеся ошибки и ограничения в handoff.

## Acceptance

- [x] Тесты запускаются без неявной зависимости от локального `.env` и
      воспроизводимо обрабатывают отсутствие `SITE_MODE` по принятому контракту.
- [x] Допустимые режимы и приоритеты проверены, ошибочные значения отклоняются
      с понятной диагностикой; тесты не изменяют runtime-контент.
- [x] Каждый затронутый контракт проверен в обоих режимах независимо, включая
      границы публикации, демо-контент, интеграции и формы; порядок тестов и
      локальное окружение не меняют результат.
- [x] Ошибки загрузки, включая обёрнутые ошибкой мокирования, устранены или
      точно отделены от других подтверждённых проблем.
- [x] Проверка покрытия создаёт отчёт, пороги проверяются без ослабления;
      полный `pnpm verify` проходит либо каждый оставшийся блокер записан.
- [x] Ошибка demo image устранена либо отдельно передана с причиной и шагами
      воспроизведения.
- [x] Проверки, ревью и ограничения отражены в handoff.

## Handoff

Полный `SITE_MODE=production pnpm verify` вне sandbox завершился успешно:
179 файлов и 1049 тестов Vitest, проверка порогов покрытия и сборка 39 маршрутов;
541 E2E-тест прошёл, 8 штатно пропущены. По запросу пользователя исправлен
слой кнопки закрытия галереи; все 60 тестов галереи прошли в трёх браузерах.
`git diff --check` и проверка границ данных прошли; runtime-контент не менялся.
Реализация и ревью выполнены основным агентом в одном сеансе.

Следующие записи сохраняют историю ранее выявленных проблем; они устранены
или успешно перепроверены итоговым запуском.

`E2E_DEVELOPMENT_MODE=1 pnpm exec playwright test
tests/e2e/inquiry/setupMode.spec.ts --workers=1` вне sandbox: 6 тестов
прошли в Chromium, Firefox и WebKit.

При внешнем `SITE_MODE=invalid` focused Vitest для siteMode, site,
orderInquiry, services, pricing, servicePublication и pricing validation с
`--sequence.shuffle --sequence.seed=296` прошёл: 7 файлов, 42 теста.
Проверены оба режима, изоляция окружения и порядок этих сценариев.

Development E2E build initially failed because `scripts/e2eServer.mjs` wrote
the removed `site.json.mode` field. It now selects `SITE_MODE` explicitly for
both fixture builds. Outside the sandbox, `E2E_DEVELOPMENT_MODE=1 pnpm exec
playwright test tests/e2e/inquiry/setupMode.spec.ts --project=chromium
--workers=1` completed successfully (2 passed). The shutdown hang reproduced
inside the sandbox at Playwright's `Terminating the WebServer` step; outside
the sandbox the server stopped and the command exited successfully.

The unrelated `pnpm exec playwright test tests/e2e/media/gallery.spec.ts:166
--project=chromium` still fails outside the sandbox: `.gallery-view` intercepts
the close button click. This gallery issue is excluded from task 296 and remains
a blocker for a successful full browser matrix. The full verify was not repeated
after the E2E server change because this focused test is still failing.

Повторный `SITE_MODE=production pnpm verify` после изменений setup прошёл
format, lint, границы, контент, Astro, типы, Vitest с покрытием, пороги,
сборку и проверку 39 маршрутов. Строковое покрытие осталось 92.81%. Браузерная
матрица повторно остановлена после последовательных падений Firefox при
создании страницы; WebKit не запущен. В Chromium повторился отдельный сбой
галереи, а тест цвета карусели (`carousel.spec.ts:108`) один раз получил
`rgb(178, 56, 10)` вместо `rgb(255, 160, 77)`; отдельный запуск этого теста
прошёл. Development E2E сценарии пропущены production-конфигурацией.

Дополнительно проверены загрузчики услуг и цен в обоих режимах и различие
требований к demo image в схеме цен. При внешнем `SITE_MODE=invalid` тест
загрузчика услуг прошёл благодаря изолированному production baseline. После
каждого теста настройки окружения, изменённые через Vitest, восстанавливаются.
Проверки FAQ и политики публикации услуг уже содержат оба режима; site и
orderInquiry проверяют отключение интеграций и доставки в development.

2026-11-29: commit `f8e9d8a9` intentionally replaced task 294's fallback
with an environment-only contract. Missing and empty `SITE_MODE` remain errors.
Vitest now sets an explicit production baseline; site and inquiry tests select
both modes independently; pricing and services now exercise both modes. Resolver tests
cover both modes, missing, empty and
invalid values, including module initialization. Its diagnostic no longer
references the removed setting. The synthetic pricing image now points to an
existing local asset required in development mode.

`pnpm format` and the 31 previously failing files passed individually; the
resolver's eight tests passed. `SITE_MODE=production pnpm verify` passed through
coverage, threshold verification, build and built-quality checks. Coverage lines:
logic 99.62%, client state 86.94%, components 90.48%, overall 92.81%.
The browser matrix was interrupted after repeated Firefox `Target crashed`
errors; a focused Firefox article test passed afterward. Chromium gallery test
`tests/e2e/media/gallery.spec.ts:166` failed in the matrix and independently:
`[data-gallery-close]` is covered by `.gallery-view`, intercepting clicks.
This separate gallery issue was already excluded from this task in task 293.
WebKit and the full browser matrix remain unverified. Primary agent performed
implementation and review in one session. No runtime content was changed.

Задача выделена из [293](../29/293-pricing-carousel-e2e-reliability.md).
При запуске `pnpm test:coverage` без `SITE_MODE` дважды получено: 31 файл
упал, 147 прошли; 13 тестов упали, 887 прошли. Диагностика:
`Invalid content in SITE_MODE or data/content/site/settings/site.json:mode:
SITE_MODE is required`. Ошибки затрагивают загрузчики, компоненты и интеграции;
в inquiry integration и Reviews Vitest оборачивает эту причину ошибкой mock.
Список 31 файла приведён ниже; подробный временный журнал —
`output/task-293/coverage.log`, если артефакт ещё существует.

`pnpm verify:coverage` завершился с ENOENT: из-за упавшего набора не создан
`coverage/coverage-final.json`. При `SITE_MODE=development` команда
`pnpm exec vitest run src/content/pricing.test.ts` дала 3 успешных теста и
одну ошибку: `items.0.image: Demo images must use local /src/assets/ originals`.

Текущий `src/content/siteMode.ts` требует непустой env, а архивная
[задача 294](../29/294-environment-driven-site-modes.md)
описывает fallback `SITE_MODE` → `site.json.mode` → `production`. Установить
актуальный контракт и источник расхождения до изменения поведения. Отдельная
ошибка E2E галереи зафиксирована в 293 и не включена в эту задачу.

Coverage failed files:

- `src/components/features/articles/ContentBlocks.test.ts`
- `src/components/features/articles/blocks/ImageBlock.test.ts`
- `src/components/features/articles/blocks/ImageGalleryBlock.test.ts`
- `src/components/features/articles/blocks/OrderFormBlock.test.ts`
- `src/components/features/services/ServiceArticle.test.ts`
- `src/components/forms/LedLettersForm.test.ts`
- `src/components/forms/order-inquiry/OrderInquiryFields.test.ts`
- `src/components/forms/order-inquiry/OrderInquiryForm.test.ts`
- `src/components/forms/order-inquiry/fields/InquiryConsent.test.ts`
- `src/components/forms/order-inquiry/fields/InquiryTextField.test.ts`
- `src/components/sections/Contacts.test.ts`
- `src/components/sections/OrderInquiry.test.ts`
- `src/components/sections/Reviews.test.ts`
- `src/components/sections/Services.test.ts`
- `src/components/sections/about/About.test.ts`
- `src/components/site-shell/contacts/ActionRail.test.ts`
- `src/components/site-shell/footer/Footer.test.ts`
- `src/components/site-shell/header/ContactMenu.test.ts`
- `src/components/site-shell/header/Header.test.ts`
- `src/components/site-shell/header/HeaderBrand.test.ts`
- `src/components/ui/media/ImageGallery.test.ts`
- `src/content/orderInquiry.test.ts`
- `src/content/pricing.test.ts`
- `src/content/services.test.ts`
- `src/content/site.test.ts`
- `src/pages/_sitemap.xml.test.ts`
- `tests/integration/articlesContent.test.ts`
- `tests/integration/catalog.test.ts`
- `tests/integration/crawlerRoutes.test.ts`
- `tests/integration/inquiry.test.ts`
- `tests/integration/shellHomeLegal.test.ts`

