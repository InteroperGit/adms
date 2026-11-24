# 251 - Адаптивные изображения и ленивая загрузка

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed по указанию пользователя 2026-11-24; проверка не завершена.
Создано 2026-11-22.

## Scope

- Пройти все маршруты и способы вывода изображений, включая CSS, Markdown/MDX,
  видеопостеры и источники, которые назначает клиентский код.
- Подбирать по компоненту `Image` с `srcset` и `sizes` для одной композиции,
  `Picture` для выбора форматов и `picture/source` с оптимизированными
  кандидатами для разных композиций по ширине экрана.
- Задавать `sizes` по ширине слота, ограничивать варианты размером исходника,
  сохранять соотношение сторон, кадрирование, focal point, alt и fallback.
- Использовать `loading="lazy"` для некритичных изображений. Явно выбирать
  eager для изображения, которое может стать LCP на конкретном маршруте
  и viewport. Назначать высокий приоритет только обоснованному кандидату.
- Сохранять работоспособность SVG и фиксированных иконок. Для public- и
  внешних URL определить доступные варианты и зафиксировать исключения,
  когда источник отдаёт только один размер.
- Сохранять runtime-контент в `data/content/`, версионируемые фикстуры
  в `tests/fixtures/content/`, загрузчики, схемы и типы в `src/`.

## Execution

- [ ] Перенести мастер-задачу в `todo`, обновить ссылки и индекс, сверить
      правила Astro, контента, дизайна, тестирования и проверки.
- [ ] Применить `astro-best-practices` и `ponytail`. Пройти этапы
      последовательно по настройкам в заголовках, без отдельной делегации.
- [x] [252](../../../2026/11/22/252-shared-responsive-image-pipeline.md) —
      общий pipeline реализован и архивирован по просьбе пользователя;
      focused checks и fixture baseline записаны. Проверка Context7 для точной
      версии Astro 7.4.12 остается незавершенной.
- [x] [250](../../../2026/11/23/250-optimize-offers-responsive-images.md) —
      OffersCarousel, responsive-макеты и состояния карусели приняты
      2026-11-23.
- [x] [251a](../../../2026/11/23/251a-stage-images-under-src-assets.md) — перенос
      подготовки изображений OffersCarousel в `src/assets/generated/`.
- [x] [251b](../../../2026/11/23/251b-centralize-content-paths.md) — единые пути к данным сайта
      и статьям перед отдельной задачей по перестройке каталогов.
- [x] [251c](../../../2026/11/23/251c-move-content-under-data.md) — перенос данных сайта
      и статей в `data/content/data/` после 251b.
- [x] [251d](../../../2026/11/23/251d-sync-local-media.md) — общая подготовка локальных
      изображений и подключение карусели, статей и галерей.
- [x] [253](../../../2026/11/23/253-responsive-home-section-images.md) — IntroductionPhoto, PricingExample, PhotoGrid и фотокарусели.
- [x] [254][task254] — изображения услуг и проектов приняты 2026-11-24.
- [x] [255](../../../2026/11/24/255-responsive-article-gallery-images.md) — блоки статей, изображения галереи, lightbox и видеопостеры.
- [x] [256](../../../2026/11/24/256-responsive-shell-and-external-images.md) —
      шапка, подвал, отзывы и резервное изображение карты; целевые проверки
      прошли.
- [ ] Сверить карту компонентов с исходниками и HTML сборки. Для каждой строки
      подтвердить выбор источника, загрузку и поведение при ошибке.
- [ ] Прогнать связанные Vitest-наборы и `pnpm check:style`, `pnpm check`,
      `pnpm test:types`, `pnpm verify:boundaries`, `pnpm verify:content`,
      fixture build и `pnpm verify:quality`. Полные ворота запустить по явному
      запросу согласно [правилам проверки](../../../../../rules/verification.md).
- [ ] Проверить целевыми E2E мобильный, планшетный и десктопный viewport,
      DPR 1 и 2, клавиатуру, отключённый JavaScript и ошибки медиа в применимых
      сценариях. Снять `currentSrc` и сетевые запросы при холодном кеше.
- [ ] Сравнить с базовыми замерами выбранные файлы, байты, сдвиги макета и LCP
      в одинаковых условиях. Провести review и записать результаты в Handoff.

## Acceptance

- [ ] Задачи 250, 251a–251d и 252–256 приняты. Все места вывода изображений
      сопоставлены с задачей и результатом проверки либо с обоснованным
      исключением.
- [ ] Браузер выбирает кандидатов по ширине слота и DPR. Один показ изображения
      использует один подходящий ресурс, включая выбор ветки карусели.
- [ ] Некритичные изображения используют ленивую загрузку. Сетевые проверки
      учитывают порог браузера. Кандидаты LCP запрашиваются сразу, а скрытые
      полноразмерные изображения галерей загружаются при открытии.
- [ ] Геометрия стабильна до загрузки. Alt, кадрирование, навигация и fallback
      проверены на затронутых маршрутах.
- [ ] Fixture build воспроизводим без production-данных. Проверки пройдены,
      замечания review закрыты, итоговые показатели записаны в Handoff.

## Handoff

Архивировано по прямому указанию пользователя. Открытые пункты ниже сохранены:
аудит всех слотов не завершён, полный E2E имеет ошибки и требуется их разбор.

2026-11-24: `ResponsiveImage` now renders `idle` before JavaScript and responds
to later load and error events. The no-JavaScript and source recovery browser
checks passed in Chromium, Firefox and WebKit. Pricing images now use `sizes`
auto with a fallback: at DPR 2 Chromium selected 640w instead of 960w for a
319px slot and 960w instead of 1200w for a 440px slot. The pricing candidate
checks passed in all three browsers. Full Vitest passed 1004 tests; coverage,
build and quality gates passed. Full E2E finished 440/444: three reproducible
header scroll failures and one WebKit contact-menu timeout, which passed alone.

The fixture comparison is saved in `output/task252/current.json`: image request
counts matched baseline; median CLS was unchanged for home and project and zero
for the service, with one service run at 0.0566. Median LCP changed from
324/200/184ms to 596/296/276ms; these local samples do not isolate the cause.
Complete the remaining slot audit and comparison, resolve or separately handle
the failing full E2E gate, and review before moving to `fixed`.

Подзадача 252 реализована и архивирована по просьбе пользователя; точная
проверка Context7 для Astro 7.4.12 остается незавершенной. Подзадача 250
принята 2026-11-23; задачи 253, 255 и 256 завершены. Полная E2E матрица
завершилась результатом 429/432; оставшиеся сбои относятся к независимому
scroll-сценарию headerSettings.

[task254]: ../../../2026/11/24/254-responsive-catalog-images.md
