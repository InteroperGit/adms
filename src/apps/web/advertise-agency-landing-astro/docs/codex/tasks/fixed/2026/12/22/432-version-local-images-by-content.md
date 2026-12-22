# 432. Версионировать URL локальных изображений по содержимому

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

Status: fixed

## Контекст

В `pnpm dev` ответ для `media/site/offers/approval.png` через `/_image` содержал
`Cache-Control: public, max-age=31536000`. Файл в `generated` совпадал с
исходником. Если заменить пиксели и сохранить путь, формат и размеры, текущий
URL не меняется. Браузер может продолжить использовать старый ответ.

Текущая статическая сборка ссылается на `/_astro/approval.C8tg6rGk_Cz0JG.webp`.
У прямых ссылок из `public` другие условия. Например, `/favicon.svg` и
`/icons/social/vk.svg` имеют постоянные имена.

## Scope

- Версионировать URL изображений из `data/content/media`, `src/assets` и
  `public` в `pnpm dev` и статической сборке.
- Сохранять логические пути в JSON, MDX и типах контента.
- Сохранять маршрут `/_image`, стандартную оптимизацию Astro и штатный HTTP-кеш.
- Сохранять прямые публичные URL, внешние адреса и семантику ссылок на
  скачивание.
- Сохранять размеры, адаптивные варианты, приоритеты загрузки и доступность.
- Хранить генерируемые копии вне Git. Использовать синтетические данные в
  проверках.
- Работы по публикации выполнять только в рамках отдельного релиза.

## Execution

Роли из заголовка можно выполнять последовательно. Делегирование не требуется.
Перед реализацией прочитать [правила](../../../../../rules/index.md) по маршруту для
сборки, медиа и тестов. Применить `astro-best-practices` при изменении
компонентов и `playwright` при проверке браузера. Сверить используемые API Astro
и Vite через Context7 с установленными версиями.

### 1. Воспроизвести ошибку

- [x] Подготовить две версии растровой фикстуры с одним именем, форматом и
      размерами. Цвет или рисунок должен отличаться. Сделать аналогичную пару
      для публичной иконки и favicon.
- [x] На изолированном `pnpm dev` получить исходный `currentSrc` и заголовки
      ответа. Заменить фикстуру, выполнить `prepare:images` и проверить картинку
      на обычной перезагрузке с включённым кешем.
- [x] Зафиксировать исходные и итоговые URL. Для фактического содержимого
      сравнить полученные байты или контрольный пиксель.

### 2. Версионировать входы оптимизатора и локальные SVG

- [x] Добавить серверный импорт отпечатка байтов через Vite. Вычислять SHA-256 и
      использовать первые 16 шестнадцатеричных символов. Привязать импорт к
      отслеживаемому файлу, чтобы замена на диске обновляла значение в dev.
      Получать отпечаток по разрешённому импорту из `src/assets`, включая копии
      runtime-медиа. Произвольный URL из контента не использовать как путь ФС.
- [x] Добавлять `v` в исходный URL внутри `href` запроса `/_image`. Сохранять
      `origWidth`, `origHeight`, `origFormat` и служебные поля метаданных Astro.
      Передавать версионированный источник через `getImageMetadata`, чтобы
      `Image`, `getImage` и все кандидаты `srcset` получали одну версию.
- [x] Для локального SVG, отдаваемого напрямую в dev, добавлять параметр в URL
      SVG. Сохранить существующие параметры и фрагмент. При проверке расширения
      брать `pathname`, чтобы загрузка SVG с `?v=` учитывалась как раньше.
- [x] В статической сборке оставить формирование имён `/_astro/` Astro и Vite.
      Проверить реальные значения `src`, `srcset`, `poster` и ссылок галереи.

### 3. Версионировать файлы из public

- [x] Расширить `prepare:images`. Читать байты каждого обычного файла
      изображения из `public`. Сохранять вложенный каталог и расширение,
      добавляя отпечаток к имени. Например, `/icons/social/vk.svg` получает
      копию `icons/social/vk.<hash>.svg` в `src/assets/generated/public/`.
- [x] Считать хэш и писать копию из одного буфера. Очистить предыдущие копии в
      пределах указанного каталога генерации. Сохранить обработку отсутствующих
      входных каталогов. Оставить оригиналы `public/` на месте и доступными по
      прежним публичным URL.
- [x] Создать общий серверный резолвер для ссылок на изображения из `public`. По
      логическому пути выбирать версионированный импорт файла. Для `ico` и SVG
      сохранять тип и использовать URL файла. Сохранять параметры и фрагменты.
      Если копии нет, сохранить прежний URL и действующий fallback.
- [x] Подключить резолвер в общий вывод медиа, карусель офферов, favicon,
      логотип, социальные иконки, изображения карточек услуг и отзывов,
      CSS-маски шагов и гарантий. Проверять локальные адреса через карту
      подготовленных файлов. Внешние адреса, `data:` и обычные ссылки на
      документы передавать как есть.
- [x] Проверить запуск через `pnpm dev`, `pnpm build`, `pnpm build:development`
      и `pnpm build:production`. Для уже запущенного dev-сервера повторить
      `pnpm prepare:images` после замены файла в `public`.

### 4. Проверить изоляцию, сборку и браузер

- [x] Добавить сфокусированные тесты для расчёта отпечатка, резолвинга URL,
      повторной подготовки и очистки удалённых файлов. Проверить пустые входы,
      вложенные пути, имена с пробелами, фрагменты SVG и разные файлы с
      одинаковым именем в разных каталогах.
- [x] Изолировать новые импорты из `generated` в E2E. Подготовить синтетические
      версии исходников в отдельных каталогах. Обычный Playwright preview
      оставить на его существующем порту. Запуск для проверки dev должен
      использовать свободный порт и завершать только собственный процесс.
- [x] В браузере проверить обычную перезагрузку после замены каждого класса
      изображений. Отдельно проверить основной `src`, выбранный `currentSrc`,
      мобильный `source` карусели, галерею, постер и публичные SVG/ICO.
- [x] Собрать один и тот же fixture-сайт до и после замены. Проверить
      существование всех новых файлов, корректный `Content-Type` и совпадение
      URL неизменённых соседних изображений. Для статических URL из `public`
      убедиться, что версия находится в пути и работает без передачи
      query-параметров в CDN.
- [ ] После правок выполнить `pnpm format`. Начать с затронутых тестов и
      `pnpm check`. После ревью запустить полный `pnpm verify`. Итоговые
      команды, результаты и ограничения записать в Handoff.

### Выявленные ошибки и незавершённые проверки

- [x] Устранить 404 для SVG отзывов из `/media/site/reviews/` в dev и
      проверить светлую и тёмную версии из исходного каталога.
- [x] Исправить проверку навигации галереи без JavaScript в
      `tests/e2e/noJavascript.spec.ts`: она ожидает `/favicon.svg`, тогда как
      фактический адрес SVG содержит версию. Проверить переход и ресурс,
      сохранив смысл теста, и повторить затронутый Chromium-сценарий.
- [x] Проверить изменение `object-fit` карусели с `cover` на `fill`: убедиться,
      что изображения сохраняют пропорции на соответствующих размерах экрана;
      при необходимости исправить отображение и повторить проверки карусели.
- [x] Дополнить сравнение двух fixture-сборок проверкой конкретных неизменённых
      соседних изображений: их байты и URL должны совпадать до и после замены.
      Текущая проверка общего URL не доказывает это условие.
- [x] Зафиксировать ограничение проверки CDN: локальный preview подтвердил
      версию в пути без query-параметров, работа конкретного CDN не проверялась.
      Проверку хостинга выполнять в рамках отдельного релиза.
- [x] Разобрать загрузку логотипа в `media/shellExternalMedia.spec.ts`:
      `naturalWidth` был равен нулю во всех трёх браузерах из-за отсутствия
      `icons/branding/butterfly-logo.svg` в изолированной E2E public-фикстуре.
      Логотип добавлен в `prepareE2eImages.mjs`; проверки логотипа, карты,
      отзывов и версионированных SVG обновлены и прошли в Chromium, Firefox и
      WebKit.
- [x] Разобрать кадрирование изображения статьи в `responsive.spec.ts`:
      ожидание 4:3 было устаревшим: `ImageBlock` не задаёт crop, поэтому
      authored-изображение сохраняет отношение 2:1 во всех трёх браузерах.
- [x] Исправить проверку геометрии при ошибке изображения услуги в
      `responsive.spec.ts`: изображение загрузилось вместо ожидаемого отказа;
      проверить перехват версионированного URL и сохранить смысл сценария.
- [x] Исправить ожидание ответа изображения без JavaScript в
      `responsive.spec.ts`: тест ожидает старый `/favicon.svg` и истекает по
      таймауту; проверить загрузку версионированного ресурса.
- [x] Согласовать три сценария `services.spec.ts` с fixture-данными: они
      ожидают одну карточку, а сборка показывает две; сохранить проверки
      содержимого, навигации и адаптивности.
- [x] Разобрать отсутствие фокуса на `#catalog-results` после возврата из
      статьи в Firefox (`content/catalog.spec.ts:270`); повторить сценарий и
      установить, воспроизводится ли сбой отдельно.
- [ ] После устранения ошибок и ревью повторить `pnpm verify`, включая полную
      браузерную матрицу, и записать фактические результаты в Handoff.

- [ ] Investigate Playwright teardown hanging after the focused Chromium
      carousel scenario reports success; rerun it to normal process exit.

## Acceptance

- [x] Замена байтов при том же пути, формате и размерах меняет URL после
      подготовки runtime-медиа и после прямой правки файла в `src/assets`.
- [x] Все варианты одного изображения получают новый источник. Старое значение
      `currentSrc` исчезает после обычной перезагрузки с включённым кешем.
- [x] Заменённые favicon, SVG-иконка и другой публичный ресурс получают новые
      пути после подготовки. Прежние прямые публичные ссылки доступны.
- [x] Повторная подготовка тех же байтов сохраняет URL. Изменение одного
      изображения сохраняет URL остальных.
- [x] Новая статическая сборка содержит новые файлы и ссылается на них. В HTML
      статической сборки нет dev-адресов `/_image` или `/@fs/`.
- [ ] Адаптивные размеры, CSS-маски, ссылки галереи и внешние источники проходят
      проверки. Изолированные сборки используют только свои тестовые данные.
- [ ] `pnpm verify` прошёл. Результаты браузерной проверки и сверки сборок
      указаны в Handoff.

## Полные пути файлов

### Реализация и точки входа

- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/astro.config.mjs`
  Подключение серверного импорта версии и настройка Vite.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/imageVersionPlugin.mjs`
  Запланированный модуль импорта отпечатков.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/imageVersionPlugin.test.mjs`
  Запланированные тесты загрузки и обновления импорта.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/prepareImages.mjs`
  Подготовка публичных копий и существующих runtime-изображений.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/prepareImages.test.mjs`
  Регрессии подготовки, повторной записи и очистки.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/devMode.mjs`
  Штатная подготовка перед dev.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/build-tools/buildMode.mjs`
  Штатная подготовка перед mode-specific build.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/package.json`
  Команды подготовки, dev, build и проверки.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/resolveImage.ts`
  Резолвинг источников Astro и SVG.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/resolveImage.test.ts`
  Тесты резолвинга и обратной совместимости.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/resolvePublicImageUrl.ts`
  Запланированный серверный резолвер `public`.
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/resolvePublicImageUrl.test.ts`
  Запланированные тесты резолвера `public`.

### Потребители и их тесты

Пары ниже могут потребовать прямой правки. Тесты сохраняют проверки текущей
разметки и поведения. При изменении `Layout.astro` добавить парный тест, если
его ещё нет. Интеграционный тест сохраняет проверку оболочки целиком.

- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/layouts/Layout.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/layouts/Layout.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/integration/shellHomeLegal.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ResponsiveImage.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ResponsiveImage.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/offers-carousel/CarouselCard.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/offers-carousel/CarouselCard.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/site-shell/branding/Logo.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/site-shell/branding/Logo.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/MaxIcon.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/MaxIcon.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/TelegramIcon.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/TelegramIcon.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/VkIcon.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/social/VkIcon.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/services/ServiceCard.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/services/ServiceCard.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/reviews/ReviewCard.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/reviews/ReviewCard.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/ordering-process/OrderingStepCard.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/ordering-process/OrderingStepCard.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/production-and-guarantees/GuidanceCard.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/production-and-guarantees/GuidanceCard.test.ts`

Проверить потребителей общего резолвера. Их правки нужны, если проверка выявит
собственный путь обхода общей обработки.

- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGallery.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGallery.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGalleryLightbox.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGalleryLightbox.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGalleryThumbnail.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/ui/media/ImageGalleryThumbnail.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/articles/blocks/VideoBlock.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/articles/blocks/VideoBlock.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/reviews/YandexReviews.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/features/reviews/YandexReviews.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/contacts/ContactsMap.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/contacts/ContactsMap.test.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/pricing/PricingExample.astro`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/components/sections/pricing/PricingExample.test.ts`

### Сборка и проверка

- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/e2e/e2eConfig.mjs`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/e2e/e2eConfig.test.mjs`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/e2e/e2eServer.mjs`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/e2e/prepareE2eContent.mjs`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/checks/verifyBuiltQuality.mjs`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/playwright.config.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/vitest.config.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/e2e/media/imageVersioning.spec.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/e2e/media/carousel.spec.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/e2e/media/shellExternalMedia.spec.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/e2e/responsive.spec.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/e2e/noJavascript.spec.ts`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/tests/fixtures/content/media/image-versioning/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/scripts/README.md`

`imageVersioning.spec.ts` и `image-versioning/` запланированы для регрессии.
Существующие проверки перечислены для сверки контрактов. В `scripts/README.md`
описать повторный `prepare:images` после обновления контента и `public`.

### Входные и выходные пути

- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/data/content/media/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/assets/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/public/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/public/favicon.ico`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/public/favicon.svg`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/public/icons/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/assets/generated/media/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/src/assets/generated/public/`
- `D:/Projects/adms/src/apps/web/advertise-agency-landing-astro/dist/_astro/`


Raster reproduction (isolated dev, 127.0.0.1:4331): the `approval.png` source was swapped from the red to blue fixture and `pnpm prepare:images` rerun. The original and final `currentSrc` were identical: `/_image?href=%2Fsrc%2Fassets%2Fgenerated%2Fmedia%2Fsite%2Fapproval.png%3ForigWidth%3D24%26origHeight%3D16%26origFormat%3Dpng&w=24&h=16&f=webp`. Both responses declared `Cache-Control: public, max-age=31536000`. The fresh source response changed from SHA-256 `e8496c6374c1ec9434dda3f1096e7942ebf244f70e6f3144e142f307bd46fa22` (pixel `[221,40,62]`) to `c3a4e1c20f7f8c9ee66642853a27fcac5b94c7a200c1e28ba33adcfc0f42f703` (pixel `[30,121,220]`). The browser's ordinary reload kept the original pixel `[221,40,59]` at the unchanged URL, reproducing stale cache behavior. SVG direct-URL behavior remains a separate check in section 2.
## Handoff

Archived at user request with open acceptance items and failed or incomplete
verification preserved below. The fixed status records the requested archive
move and does not assert that all quality gates passed.

Fixture isolation follow-up (2026-12-22): the asset glob excluded only the
other standard E2E variant, so an additional `e2e-generated/static` image was
matched. `scripts/e2e/e2eConfig.mjs` now excludes every other generated
variant and files directly under that directory; the existing config test was
updated. `node output/task432/glob-isolation-probe.mjs` exercised both variants
with a temporary root marker and an existing third variant: only the selected
fixture images matched. `node --test scripts/e2e/e2eConfig.test.mjs`, focused
ESLint, `pnpm format` and `pnpm check` (681 files, no diagnostics) passed.
`node output/task432/static-build-check.mjs` rebuilt both isolated fixtures;
the 23 resulting HTML files contain no dev paths, and all 19 new URLs appear
in HTML and have files. Local preview returned HTTP 200 with expected image
content types. Focused Vitest passed 38 tests covering responsive images,
external URLs, public image consumers, gallery links and CSS masks. Earlier
browser checks covered the gallery and carousel across browsers.

After the change, the focused Chromium carousel scenario reported success twice,
but each Playwright process remained running after the test result and was
interrupted; neither invocation produced a final summary. Logs:
`output/task432/isolation-carousel.log` and
`output/task432/isolation-carousel-final.log`. The acceptance item stays open
until the browser command exits normally and its results are reviewed. Context7
returned Vite 8.3.5 documentation for the installed 8.3.8; its tinyglobby query
timed out, so matching was checked against the locally installed matcher.


Static build acceptance (2026-12-22): inspected all 23 HTML files in
`output/task432/static-builds/after`. Every one of the 19 new URLs recorded by
`output/task432/static-build-check.mjs` appears in HTML and resolves to an
existing file; no HTML contained `/_image` or `/@fs/`. The earlier local preview
check returned HTTP 200 for all 19 URLs. These are synthetic fixture builds;
production hosting and CDN delivery were not tested.

Repeated preparation (2026-12-22): `node
output/task432/repeat-preparation-probe.mjs` passed in Chromium against an
isolated dev server. Repeating preparation preserved both image URLs. Replacing
the runtime image changed its fingerprint from `7c8f9d67ed956071` to
`9b3bbfed96cbab42`, while the direct asset URL stayed unchanged. Replacing the
direct asset then preserved the runtime image URL. Earlier fixture builds
confirmed stable URLs and bytes for two specific neighbors; the preparation unit
test also covers repeatability and an unchanged public icon. Full log:
`output/task432/repeat-preparation-probe.log`. The first attempt timed out
waiting for full page load; the successful retry waited for document readiness.
The isolated fixture lacks unrelated icons, whose requests returned 404. Browser
evidence covers Chromium and synthetic data; a real CDN was not tested.


Acceptance, public resources (2026-12-22): the two isolated fixture builds
recorded in `output/task432/static-build-result.json` use different versioned
paths after replacing favicon SVG, favicon ICO and the VK SVG icon.
`node output/task432/public-direct-check.mjs` checked the after build on local
preview with an automatically assigned port. Each new versioned URL and its
original direct URL (`/favicon.svg`, `/favicon.ico`, `/icons/social/vk.svg`)
returned HTTP 200, the expected image Content-Type and the same bytes as the
replaced fixture. The before and after source bytes differ. Results are in
ignored `output/task432/public-direct-result.json`; the preview was stopped by
its own handle. CDN behavior was not tested.

Acceptance, responsive variants and browser cache (2026-12-22):
`node output/task432/wide-browser-check.mjs` passed in Chromium against an
isolated dev server on an automatically assigned port. The 1440 × 960
synthetic PNG produced five article `srcset` candidates (320, 640, 960, 1280
and 1440 pixels); every candidate URL changed after replacement, while its
width descriptor remained the same. In the same browser context, an ordinary
reload changed the article and mobile carousel `currentSrc`; the final
resources returned HTTP 200. No Playwright network routing was enabled, so the
browser HTTP cache was not disabled. The test covers Chromium and this fixture,
not every browser or deployment. Detailed URLs are in ignored
`output/task432/wide-browser-result.json`; unrelated icons absent from the
isolated public fixture returned 404. The server stopped through its own handle.

Acceptance, replacement at a stable path (2026-12-22):
`node output/task432/acceptance-byte-probe.mjs` passed in Chromium against an
isolated dev server on an automatically assigned port. Two synthetic PNGs have
different bytes but identical format and dimensions (24 × 16). After replacing
the runtime source and calling `prepareImages`, its rendered `src` changed from
fingerprint `7c8f9d67ed956071` to `9b3bbfed96cbab42`, while the direct asset
URL stayed unchanged. Replacing the synthetic file directly under `src/assets`
then changed its URL to the same new fingerprint while the runtime URL stayed
unchanged. The test file and server were removed/stopped by the probe. Its
isolated public directory omits unrelated icons, which produced 404s; the check
concerns the two image URLs, not those resources. Full output is in ignored
`output/task432/acceptance-byte-probe.log`.

SVG отзывов в dev (2026-12-22): `getVectorImageUrl` возвращал логический
`/media/site/...`, который Astro не раздаёт, хотя подготовленная копия
существовала. Теперь dev-URL указывает на `/src/assets/generated/media/...`
и сохраняет параметры, фрагмент и отпечаток. `pnpm.cmd format`, `pnpm.cmd check`,
ESLint для изменённых файлов и Vitest для резолвера, ResponsiveImage и отзывов
прошли (27 тестов). Изолированный dev-сервер на свободном порту проверил через
временный маршрут реальные светлый и тёмный SVG: HTTP 200, `image/svg+xml`,
байты совпадают с исходными файлами. Сервер остановлен своим обработчиком.

Локальные изображения оболочки (2026-12-22): изолированный E2E `public`
не содержал логотипа, поэтому запрос возвращал 404 и `naturalWidth` был равен
нулю. В синтетическую фикстуру добавлен SVG логотипа и его подготовка для обоих
вариантов E2E. В `shellExternalMedia.spec.ts` проверены версионированные URL и
декодирование логотипа, карты и изображения отзывов; остальные проверки сценария
сохранены. `pnpm.cmd format`, ESLint изменённых файлов и `pnpm.cmd exec
playwright test tests/e2e/media/shellExternalMedia.spec.ts` прошли (3 теста:
Chromium, Firefox, WebKit). Полная браузерная матрица после изменения общей
фикстуры и `pnpm verify` остаются для итоговой проверки после остальных ошибок.

Полная проверка (2026-12-22): `pnpm.cmd verify` прошёл форматирование, lint,
границы, CSS, контент, `check`, типы, расположение тестов, тесты с покрытием,
пороги покрытия и production-сборку; остановился на `verify:quality` из-за
ссылок на восемь неопубликованных услуг. Покрытие строк: logic 97,71%, client
state 94,25%, components 92,95%, overall 93,97%. Согласно решению пользователя
футер сохраняет услуги из контента без фильтрации; черновики не публиковались.

Поскольку `verify` остановился до E2E, отдельно выполнен `pnpm.cmd test:e2e`
на fixture-сборке: Chromium, Firefox и WebKit; 751 passed, 22 failed,
10 skipped, 22,1 минуты. Ошибки и следующие действия перечислены отдельными
пунктами выше. Карусель, галерея и переход галереи без JavaScript прошли во
всех трёх браузерах. Полный отчёт и трассы — в игнорируемом
`output/playwright/`. Проверка `pnpm verify` и соответствующий пункт остаются
незавершёнными; конкретный CDN не проверялся.

Ограничение CDN (2026-12-22): локальный preview подтвердил версию в пути
статических URL из `public` без query-параметров. Работа конкретного CDN не
проверялась; проверку хостинга следует выполнить в рамках отдельного релиза.
Основание — локальная проверка `node output/task432/static-build-check.mjs`,
результат которой описан ниже.

Соседние изображения (2026-12-22): `node output/task432/static-build-check.mjs`
собрал изолированный fixture-сайт до и после замены и сравнил URL из HTML и
байты конкретных неизменённых соседей. В обеих сборках совпали
`/_astro/neighbor.BzmXOcxY_Z21MXQj.webp` (76 байт, SHA-256
`1b68cdb620b80ef808ef67731123509b19d86878f0173ae1faee6b359a39f1ba`)
и `/_astro/neighbor.babff41a8ff8fbfe.o42Cibfi.svg` (181 байт, SHA-256
`babff41a8ff8fbfe37b8f070218a4a49cf93f4e9949496205cbf8b648fcd7356`).
Проверка существования новых файлов и ответов локального preview тоже прошла.
Первый запуск выявил объединение одинаковых исходников сборщиком; соседи сделаны
отличными от заменяемых изображений. Скрипт и полный отчёт остаются в
игнорируемом `output/task432/`; `pnpm.cmd format` прошёл. Реальный CDN и полный
набор тестов не проверялись.

Геометрия карусели (2026-12-22): `fill` мог растягивать изображения при
несовпадении пропорций с карточкой. Возвращён `object-fit: cover`: пропорции
сохраняются, а лишние края обрезаются с учётом фокусной точки. Chromium проверил
выбор и декодирование изображений, а также `cover` на пяти мобильных и
настольных ширинах. `pnpm.cmd exec playwright test
tests/e2e/media/carousel.spec.ts --project=chromium` прошёл (12 тестов).
После исправления ошибки типа в тесте повторно прошёл затронутый сценарий
`--grep "selects and decodes artwork at each breakpoint"`. Также прошли
`pnpm.cmd format`, `pnpm.cmd check`, ESLint изменённых файлов и
`pnpm.cmd exec vitest run src/components/sections/offers-carousel/CarouselCard.test.ts`
(5 тестов). Другие браузеры и полный набор тестов не запускались по ограничению
пользователя; визуальная оценка изображений реального контента не проводилась.

Навигация галереи без JavaScript (2026-12-22): тест проверяет версионированный
адрес SVG, переход именно по адресу ссылки, HTTP 200, `image/svg+xml` и
содержимое SVG. `pnpm.cmd format` и ESLint для `noJavascript.spec.ts` прошли.
`pnpm.cmd exec playwright test tests/e2e/noJavascript.spec.ts
--project=chromium --grep "gallery and chart remain readable without JavaScript"`
прошёл (1 тест). Первый запуск выявил два сегмента версии в имени файла; после
исправления шаблона повторный запуск прошёл. Остальные браузеры и полный набор
тестов не запускались по ограничению пользователя.

Проверка маршрутов (2026-12-22): все восемь записей в
`data/content/data/site/data/services.json` и соответствующие статьи MDX имеют
статус `draft`. Обычная `pnpm build` использует `SITE_MODE=production` и не
генерирует страницы черновиков; футер намеренно выводит адреса всех услуг из
контента. `pnpm build:development` прошёл и создал все восемь файлов страниц.
Его `pnpm verify:quality` завершился с ошибкой для главного изображения на
странице `services/vyveski/`. После проверки выполнена обычная `pnpm build`.
По решению пользователя пункт о ссылках удалён: список услуг футера задаётся
строго контентом, без последующей фильтрации. Публикация черновиков ради проверки
исключена; `verify:quality` продолжает обнаруживать отсутствующие URL.

Public resolver integration: shared media, gallery links, posters, carousel,
favicons, branding, social icons, cards and CSS masks use the prepared asset map.
Synthetic Vitest coverage checks the consumers and unchanged document links.
The Vite plugin refreshes its map when the generated manifest changes.
The focused suites passed (65 component tests and 6 build-tool tests). A wider
suite found an outdated SVG expectation in reviews; the corrected review suite
passed all 5 tests. `pnpm lint`, `pnpm check` and `pnpm format:check` passed.

All three builds passed: `pnpm build`, `pnpm build:development` and
`pnpm build:production`. `pnpm dev` served an isolated smoke site on port 4346
with HTTP 200; only that process was stopped. On the running server at 4340,
replacing a synthetic public SVG and repeating `prepare:images` changed the URL:
`/src/assets/generated/public/__task432-public-probe.1951c52cb4ec66e3.svg?no-inline&mode=dark#symbol`
to
`/src/assets/generated/public/__task432-public-probe.514776f2ee7dad85.svg?no-inline&mode=dark#symbol`.
The response bytes matched each fixture. The probe files were removed and
preparation repeated. Static HTML uses `/_astro/` URLs for favicon, branding,
social icons and masks. Context7 served current Astro docs and Vite 8.3.5 docs
for the installed Astro 7.4.12 and Vite 8.3.8. Browser replacement evidence
was added on 2026-12-22 below.

Подготовка `public`: `node --test scripts/build-tools/prepareImages.test.mjs`
проверяет повторный запуск, замену байтов, очистку старых копий и отсутствие
входных каталогов. После `pnpm prepare:images` исходные `/icons/social/vk.svg`
и `/favicon.ico` на dev-сервере ответили HTTP 200 с байтами исходных файлов.

Резолвер `public`: focused Vitest проверяет выбор копии, сохранение параметров
и фрагментов и fallback. Изолированная тестовая сборка выдала файловые URL
`/_astro/` для SVG и ICO с исходными расширениями, параметрами и фрагментами;
байты выпущенных файлов совпали с исходниками. Dev-ответы файловых URL также
сохранили тип и байты. Подключение резолвера к потребителям остаётся отдельным
пунктом задачи.

Заполнить при исполнении. Указать фактические роли, файлы, команды, сравниваемые
URL, результаты тестов и непроверенные условия хостинга.

Focused boundary tests (2026-12-21): `node --test
scripts/build-tools/prepareImages.test.mjs
scripts/build-tools/imageVersionPlugin.test.mjs` passed 8 tests, including
SHA-256 of an empty file, tracked nested paths with spaces, repeat preparation,
replacement, and removing generated copies after deleting a source. The
`resolvePublicImageUrl.test.ts` suite passed 11 tests, including same basenames
in different directories, nested paths, encoded spaces, SVG query parameters
and fragments, and empty/unmatched inputs.

## История статусов


- `2026-12-21T07:29:53+03:00` — `backlog`. Задача создана для будущей
  реализации.
- `2026-12-21T07:33:50+03:00` — `todo`.
- `2026-12-22T23:35:39+03:00` - `fixed` at user request; elapsed development time: 1 days, 16 hours, 1 minutes.






Static build verification (2026-12-21): pnpm build completed with Astro/Vite /_astro/ filenames. Built HTML contains no /_image or /@fs/ URLs; offers carousel src and both desktop/mobile srcset values resolve to /_astro/ assets. The carousel now constrains transformed slides and makes each picture fill the card viewport; The current component uses `object-fit: fill`; its visual effect needs review.

E2E isolation (2026-12-21): `scripts/e2e/prepareE2eImages.mjs` creates separate
synthetic image inputs for `preview` and `dev` under ignored
`output/playwright/image-fixtures/`, then prepares assets into
`src/assets/e2e-generated/<variant>/`. `scripts/e2e/e2eConfig.mjs` redirects
generated imports to the selected variant and excludes the other variant.
Playwright preview remains on 4327. `scripts/e2e/e2eDevServer.mjs` starts Astro
with `port: 0` and stops its own server handle. Focused tests passed:
`node --test scripts/e2e/e2eConfig.test.mjs
scripts/build-tools/prepareImages.test.mjs
scripts/build-tools/imageVersionPlugin.test.mjs` (9 tests); `pnpm check` and
ESLint for changed scripts passed. A dev smoke start selected port 40736, and
that port was free after stopping the server. The Chromium `noJavascript` run
had 6 passes and 1 failure: an existing assertion expects `/favicon.svg`, while
the new resolver returns its versioned `/_astro/favicon.<hash>.svg` URL.

Browser replacement check (2026-12-22): a one-off isolated Chromium check in
`output/playwright/task432-browser-check.mjs` used synthetic before/after
images and retained the browser cache. After replacing the sources, ordinary
reloads changed the main image `src` and `currentSrc`, mobile carousel source
and selected `currentSrc`, gallery URL, video poster, favicon SVG and ICO.
Every final resource returned HTTP 200: raster resources were `image/webp`, the
SVG was `image/svg+xml`, and the ICO was `image/x-icon`. The detailed URL report
is in ignored `output/playwright/task432-browser-result.json`. The generated
ICO is a browser fixture derived from the before/after PNG bytes.

Static fixture build check (2026-12-22): the ignored
`output/task432/static-build-check.mjs` built the same isolated fixture twice,
with only the synthetic before/after bytes changed. The after build contained
all new WebP, SVG and ICO files; local preview returned HTTP 200 with
`image/webp`, `image/svg+xml` and `image/x-icon`. The report includes shared URLs, but the script only asserts that at least one
URL is shared; it does not verify specific unchanged neighboring images or
their bytes. The neighboring-image criterion remains open.
Public favicon and VK URLs used content hashes in their `/_astro/` paths and
the canonical references had no query parameters. The report is in ignored
`output/task432/static-build-result.json`; the generated catalog was restored
with `pnpm.cmd prepare:images` after the check.



Review (2026-12-22): the static comparison does not establish stability of
specific unchanged neighboring images. Public path URLs were tested on local
preview without query parameters; behavior on an actual CDN was not tested.
The existing no-JavaScript E2E assertion expects the old favicon URL and needs
to be reconciled with the versioned URL. The carousel changed from `cover` to
`fill`, which can distort images and needs visual review.

Verification (2026-12-22): `pnpm.cmd format` passed. Focused
`node --test scripts/build-tools/prepareImages.test.mjs
scripts/build-tools/imageVersionPlugin.test.mjs scripts/e2e/e2eConfig.test.mjs`
passed 9 tests. Focused Vitest for the image resolvers, integration,
ResponsiveImage, reviews, ordering step and shell passed 66 tests in 7 files.
`pnpm.cmd check` and `pnpm.cmd lint` passed before review.

`pnpm.cmd verify` failed at `verify:quality` after format, lint, content
boundaries, CSS, content invariants, Astro check, types, component colocation,
coverage and build passed. Line coverage: logic 97.71%, client state 94.25%,
components 92.95%, overall 93.97%. The quality check reports eight absent
`/services/.../` routes linked from built pages; repeating
`pnpm.cmd verify:quality` reproduced the failure. For example, `vyveski` is
marked draft in runtime service data. The cause of all missing links and its
relationship to site mode require separate investigation; runtime content was
not modified. The verify sequence stopped before its E2E stage.

Focused `pnpm.cmd exec playwright test tests/e2e/noJavascript.spec.ts
--project=chromium` returned 6 passed and 1 failed: the gallery navigation
assertion expects `/favicon.svg`, but the page reaches the versioned SVG path.
The full browser matrix was not run. Resolve the quality and E2E failures,
review carousel image geometry, complete the neighbor comparison, and rerun
`pnpm verify` before closing the task. Review and verification were performed
sequentially by the primary agent; no delegation was used.

Development quality follow-up: the `vyveski` article image was already lazy;
the quality checker still required a high-priority eager image for article
media. The user confirmed that article images should remain lazy and requested
removal of the obsolete checklist item. The checker now enforces lazy loading
without high fetch priority for article image and gallery blocks. Its existing
lead-image rule remains for non-article detail pages. `pnpm.cmd format`,
`node --test scripts/checks/verifyLeadImageQuality.test.mjs` (3 tests),
`pnpm.cmd build:development` and `pnpm.cmd verify:quality` (43 routes) passed.
`pnpm.cmd check` and `pnpm.cmd lint` passed. A subsequent `pnpm.cmd verify`
was interrupted at the production build when the user requested focused tests
only; its coverage thresholds had passed. Production quality and E2E were not
run in this invocation. Use focused tests for subsequent work as requested.

Responsive image ratio follow-up (2026-12-22): `ImageBlock.astro` renders
article media without a crop class, and `ResponsiveImage.astro` reserves the
authored `width / height` ratio for that mode. The E2E scenario temporarily
sets a synthetic 2:1 image; its 4:3 service expectation contradicted the
runtime contract and produced the same failure in Chromium, Firefox and
WebKit. Updated `tests/e2e/responsive.spec.ts` to describe and assert the
authored 2:1 ratio for both article paths. No runtime code was changed.
Focused responsive ratio verification (2026-12-22): `pnpm.cmd format` passed.
`pnpm.cmd exec playwright test tests/e2e/responsive.spec.ts -g "article image frames preserve the authored ratio" --project=chromium --project=firefox --project=webkit` passed 3/3 (Chromium, Firefox, WebKit). `pnpm.cmd check` passed with 681 files and no diagnostics; ESLint passed for `tests/e2e/responsive.spec.ts`. The 4:3 expectation was a stale test contract; runtime article images remain uncropped and preserve authored dimensions.

Versioned favicon failure geometry (2026-12-22): updated
`tests/e2e/responsive.spec.ts` to intercept the emitted
`favicon.<fingerprint>.<asset-hash>.svg` path and assert that this exact
versioned request is aborted. The scenario still verifies zero natural width
and a non-collapsed frame. Focused Chromium verification passed.

Versioned favicon response without JavaScript (2026-12-22): changed the
`responsive.spec.ts` response predicate to match the emitted versioned favicon
pathname instead of the obsolete `/favicon.svg` URL. The lazy image remains
visible and the response is still required to be successful. Focused Chromium
verification passed.

Services fixture follow-up (2026-12-22): the isolated build publishes neon and
svetovye-bukvy. Updated the three service scenarios to expect both and select
svetovye-bukvy by its content; retained content, navigation and responsive grid
checks. `pnpm format` passed, then the three focused scenarios passed in
Chromium, Firefox and WebKit (9 passed). The fixture and publication rules were
not changed.

Firefox catalog focus (2026-12-22): the isolated return scenario failed twice
with `--repeat-each=2`. Firefox generated click detail 1 for Enter, so the
article classified keyboard navigation as pointer navigation and blurred the
anchor. The article now records Enter separately, and the catalog explicitly
focuses results for keyboard return while preserving native anchor scrolling.
The focused return scenario passed in Chromium, Firefox and WebKit (3 passed),
including pointer and keyboard behavior. No delegation was used.

Verification follow-up (2026-12-22): `pnpm format`, focused catalog Vitest
(37 passed), `pnpm check` (681 files, no diagnostics), and focused service
and catalog-return browser checks passed. `pnpm verify` passed through build,
including 248 test files and 1348 tests and all coverage thresholds, but
`verify:quality` failed on eight existing missing service routes linked from the
footer. This preserves the user's decision to render footer content unfiltered
and not publish drafts. The verify sequence therefore did not reach E2E.
A separate `pnpm test:e2e` started 783 tests; its live log recorded 516 passed,
8 skipped and 259 failed, all Firefox failures. An inspected failure reported
`browserContext.newPage: Target crashed`; the isolated Firefox return scenario
passed earlier. After all 783 results were logged, the Playwright process had
not exited or produced its final summary. Logs are in
`output/task432-verify.log` and `output/task432-e2e-full.log`. Full verification
remains incomplete: diagnose Firefox crashes and the stuck teardown, resolve the
existing quality failure without changing footer behavior, and rerun acceptance.
The stalled Playwright session was interrupted after the above results were
logged; the final reporter summary and normal teardown were not observed.
