# 434 — Страница «Отзывы»

- **Executor:** Sol (`gpt-6.2-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

Цель страницы — помочь потенциальному клиенту убедиться в опыте агентства
перед обращением. Посетитель знакомится с отзывами и может обсудить проект
через форму на той же странице.

## Scope

- Создать страницу `/reviews` в дизайне существующих внутренних страниц.
- Разместить по порядку заголовок «Отзывы», виджет Яндекс Карт с кнопкой
  «Все отзывы» и форму «Обсудить проект».
- Использовать существующую интеграцию Яндекс Карт и настроенную карточку
  компании как источник отзывов первого релиза.
- Показать одну кнопку «Все отзывы» рядом с виджетом. Она открывает страницу
  отзывов компании в Яндекс Картах, где можно прочитать и оставить отзыв.
- Сохранить доступ к кнопке «Все отзывы» при отключённом виджете и при
  блокировке внешнего iframe.
- Переиспользовать секцию «Обсудить проект» с главной со всеми полями,
  валидацией, согласием, статусами отправки и условиями её доступности.
- Направить все пункты меню «Отзывы» на `/reviews`.
- Сохранить блок отзывов на главной и его внешний переход в Яндекс Карты
  под подписью «Все отзывы».
- Добавить в блок на главной внутреннюю ссылку «Страница отзывов» на `/reviews`.
- Задать заголовок и описание для поиска. Разрешить индексацию и включить
  страницу в sitemap при настроенном адресе сайта.

## Execution

- [ ] Перенести задачу в `todo` и обновить индекс. Прочитать [правила
      проекта](../../rules/index.md). Применить `astro-best-practices`,
      `playwright`, `ponytail` и правила контента, дизайна, форм и проверок.
      Использовать роли из заголовка. Первичный агент отвечает за интеграцию,
      итоговые проверки и передачу результата.
- [ ] Собрать маршрут на общем `Layout` с одним `h1`. Встроить существующий
      `YandexReviews`, кнопку-ссылку и `OrderInquirySection`. Взять URL кнопки
      из `reviewsSection.action.href`. Открывать Яндекс Карты в новой вкладке
      по существующему соглашению и сообщать об этом в доступном имени ссылки.
- [ ] Добавить в `YandexReviews` необязательный параметр `linkPlaceholder`
      со значением `true` по умолчанию. Передать `false` на `/reviews`.
      При отключённом виджете показать тематическую заглушку без ссылки.
      Кнопку рядом с виджетом выводить независимо от состояния iframe.
- [ ] Сохранить `id="reviews"` блока на главной и кликабельную заглушку.
      Добавить ссылку на новую страницу через слот действий `Section`.
      В эксплуатационной навигации направить `menu` и `bottomMenu` на `/reviews`
      для пункта «Отзывы». Синхронизировать шаблон и тестовую навигацию.
- [ ] Добавить в строгую схему и тип контента секции объект `page` с непустыми
      `title`, `seoTitle`, `description` и отдельное поле `pageLinkLabel`.
      Обновить шаблон, фикстуры и рабочий JSON одновременно со схемой.
      Использовать готовый загрузчик `reviewsSection`.
- [ ] Задать в рабочем JSON заголовок «Отзывы», SEO-заголовок «Отзывы клиентов»
      и описание «Отзывы клиентов о работе рекламного агентства. Читайте отзывы
      в Яндекс Картах и обсудите свой проект с нами.». Задать `pageLinkLabel`
      «Страница отзывов» и обновить `action.label` на «Все отзывы».
- [ ] Передать SEO-поля в `Layout` и добавить `/reviews/` в sitemap. Проверить
      канонический URL при заданном адресе сайта и сохранение пустого sitemap
      в среде без него.
- [ ] После правок выполнить `pnpm format` и `pnpm format:content`. Запустить
      затронутые тесты Vitest, `pnpm exec playwright test tests/e2e/content/reviews.spec.ts`
      и `pnpm test:content-catalog`. Для браузерных тестов использовать общие
      фикстуры и изолированный получатель заявки. После ревью выполнить
      `pnpm verify`.
- [ ] Записать в Handoff файлы, модели, команды и результаты. Указать, какие
      сценарии отправки подтверждены изолированным получателем. Перед выпуском
      сверить рабочий JSON с новой схемой и ссылку с карточкой организации.

## Файлы

### Регистрация задачи

| Полный путь | Действие |
| --- | --- |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\docs\codex\tasks\todo\434-reviews-page.md` | Активная задача. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\.codex\TASKS.md` | Ссылка на задачу в индексе. |

### Реализация

| Полный путь | Действие |
| --- | --- |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\reviews.astro` | Создать маршрут и собрать блоки страницы. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\reviews\ReviewsSection.astro` | Добавить ссылку «Страница отзывов» на главной. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\reviews\YandexReviews.astro` | Добавить режим заглушки без ссылки. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\reviews.ts` | Валидировать новые поля контента. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\sections\review.ts` | Синхронизировать `ReviewsContent` со схемой. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\sitemap.xml.ts` | Добавить `/reviews/` в sitemap. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\settings\navigation.json` | Обновить рабочую навигацию вне Git. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\content\sections\reviews.json` | Добавить тексты и подписи в рабочий контент вне Git. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\settings\navigation.json` | Синхронизировать шаблон навигации. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\content\sections\reviews.json` | Синхронизировать шаблон контента со схемой. |

### Переиспользуемые зависимости

| Полный путь | Назначение |
| --- | --- |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\layouts\Layout.astro` | Каркас страницы, SEO, навигация и темы. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\order-inquiry\OrderInquirySection.astro` | Секция «Обсудить проект» с главной. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\forms\order-inquiry\OrderInquiryForm.astro` | Форма и её контракт отправки. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\ui\Section.astro` | Оформление секций и слот действий. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\ui\Button.astro` | Оформление ссылки-кнопки. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\sections\reviews.ts` | Загрузка контента секции отзывов. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\content\data\site\settings\integrations.json` | Идентификатор организации и состояние виджета. |

### Фикстуры и проверки

| Полный путь | Действие |
| --- | --- |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\settings\navigation.json` | Подключить маршрут в верхней и нижней тестовой навигации. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\content\sections\reviews.json` | Заполнить новые поля тестовыми данными. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\site.ts` | Синхронизировать пример ссылки в навигации. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\review.ts` | Добавить положительный и отрицательный примеры `ReviewsContent`. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\_reviews.test.ts` | Проверить заголовок, порядок блоков, ссылку и форму; скрытое имя не создаёт маршрут Astro. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\reviews\ReviewsSection.test.ts` | Проверить внешнюю и внутреннюю ссылки на главной. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\reviews\YandexReviews.test.ts` | Проверить iframe и оба режима заглушки. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\sections\reviews.test.ts` | Проверить новые поля и ошибки схемы. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\_sitemap.xml.test.ts` | Проверить URL отзывов и пустой sitemap без origin. |
| `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\content\reviews.spec.ts` | Создать браузерные проверки навигации, виджета, доступности и формы. |

## Acceptance

- [ ] `/reviews` открывается напрямую, из верхнего меню, мобильного меню,
      нижней навигации и по ссылке «Страница отзывов» на главной.
- [ ] У страницы один `h1` «Отзывы». Виджет с кнопкой «Все отзывы» расположен
      перед секцией «Обсудить проект».
- [ ] Кнопки «Все отзывы» на главной и на `/reviews` ведут в одну карточку
      компании в Яндекс Картах. На `/reviews` одна внешняя ссылка на отзывы
      при загруженном, отключённом и заблокированном iframe.
- [ ] На `/reviews` работает существующая форма. Проверены обязательные поля,
      успешный ответ тестового получателя, сохранение ввода при ошибке сети
      и состояние при отключённой отправке.
- [ ] Страница читаема на мобильном, планшетном и настольном экранах в обеих
      темах. Проверены клавиатура, видимый фокус, увеличение текста и отсутствие
      горизонтальной прокрутки на узком экране.
- [ ] В HTML есть собственные `title` и `description`. При настроенном адресе
      сайта канонический URL совпадает с URL в sitemap, страница индексируема.
- [ ] Проверки пройдены, результаты записаны в Handoff.

## История статусов

- 2026-12-23T03:10:32+03:00 — backlog. Зарегистрировано согласованное ТЗ.
- 2026-12-23T03:23:24+03:00 — todo. Начата реализация по запросу пользователя.
- 2026-12-23T03:45:00+03:00 — fixed. Реализация и проверки завершены.

## Handoff

Реализованы маршрут `/reviews`, режимы заглушки, внутренняя ссылка с главной, навигация, строгая схема контента и sitemap. Добавлены unit, contract и E2E проверки.

Проверки: `pnpm.cmd format`, `pnpm.cmd format:content`, `pnpm.cmd test:content-catalog`, `pnpm.cmd test:types`, `pnpm.cmd verify:boundaries`, `pnpm.cmd verify:content`, focused Vitest (20 passed), Playwright reviews (9 passed в Chromium, Firefox и WebKit). `pnpm.cmd verify` остановился на существующих TypeScript-ошибках в `src/content/pages/resolveAboutBlocks.ts`; остальные gates до `check` прошли.

Изолированный E2E-получатель подтвердил успешную отправку и retry после ошибки с сохранением введённых полей.


