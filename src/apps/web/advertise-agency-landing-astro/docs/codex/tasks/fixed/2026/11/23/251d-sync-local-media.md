# 251d — Подготовка локальных изображений для сайта и статей

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус — fixed. Завершено 2026-11-23.

Подзадача [251](../../../../todo/251-responsive-images-master.md). Выполнить после
[251b](251b-centralize-content-paths.md) и
[251c](251c-move-content-under-data.md).

## Scope

- Хранить локальные оригиналы для публикации вне Git в
  `data/content/media/articles/` и `data/content/media/site/`.
- Определять корень оригиналов через общую конфигурацию путей. Хранить
  восстанавливаемые копии в игнорируемом `src/assets/generated/media/`.
- Создать `scripts/prepareImages.mjs` и команду `pnpm prepare:images`.
  Скрипт принимает источник и назначение и рекурсивно синхронизирует
  поддерживаемые изображения в одном направлении с сохранением путей.
- Синхронизировать каталог целиком по файловой системе. Сбор ссылок
  из JSON и MDX перед копированием отложить.
- Обновлять копии и удалять устаревшие файлы только в выделенном каталоге
  назначения. Допускать отсутствие локального корня при работе по HTTPS.
- Ссылаться на локальные файлы путями относительно `media/`. Разрешать их
  через общий загрузчик изображений. Использовать HTTPS URL S3 или CDN
  напрямую. Размеры вариантов для Astro задают компоненты.
- Перевести OffersCarousel на общую подготовку и подключить статьи
  и галереи. Сохранить правила публикации изображений.

## Execution

- [x] После 251b и 251c сверить правила контента, Astro и проверок.
      Применить `ponytail` и `astro-best-practices`. Выполнить работу
      последовательно по ролям из заголовка без делегации.
- [x] Настроить корень медиа и реализовать синхронизацию с проверкой границ
      назначения и обработкой отсутствующего источника.
- [x] Подключить `prepare:images` к `dev` и `build`. Настроить изолированные
      источники и назначения для CI и E2E. Описать ручной запуск команды
      при добавлении файлов во время работы dev-сервера.
- [x] Перенести оригиналы карусели из `public/images/offers/` в
      `data/content/media/site/offers/`, перевести ссылки на общий
      загрузчик и убрать `prepareOfferImages.mjs` после перевода его
      потребителей. Подключить тот же загрузчик к статьям и галереям.
- [x] Выполнить целевые проверки скрипта и загрузчиков,
      `pnpm check`, `pnpm verify:boundaries` и сборку на фикстурах.
      Провести ревью и записать команды и результаты в Handoff.

## Acceptance

- [x] Команда восстанавливает копии после очистки каталога назначения,
      сохраняет вложенные пути, обновляет изменённые файлы и удаляет
      устаревшие копии. Оригиналы и файлы за пределами назначения целы.
- [x] Скрипт одинаково обрабатывает `articles/`, `site/` и новый подкаталог
      без изменения кода. Подготовка запускается вручную и через dev/build.
- [x] Сборка с одними HTTPS URL проходит без локального `media/`.
      Отсутствующий локальный файл, на который ссылается публикуемый
      контент, даёт ошибку с путём и местом ссылки.
- [x] Карусель, статьи и галереи отображают локальные и удалённые
      изображения. Для локальных файлов Astro формирует нужные варианты.
- [x] CI и E2E используют синтетические оригиналы и свои рабочие копии.
      Рабочие оригиналы и сгенерированные копии остаются вне Git.

## Handoff

`src/content/contentPaths.mjs` exposes `media/site` and `media/articles`.
`scripts/prepareImages.mjs` stages nested media to ignored
`src/assets/generated/media/` and removes stale generated files. The `dev` and
`build` scripts run `prepare:images`; E2E stages from an isolated empty media
root. Runtime raster image URLs use `/media/site/...`, resolved through the
shared Astro asset pipeline.

Moved 22 raster originals from `public/images/` to local
`data/content/media/site/`. SHA256 matched every copy before old public raster
files were removed. Public SVGs remain in place. Runtime media is ignored by
Git.

Verification:
- `node --test scripts/prepareImages.test.mjs` — 2/2 passed.
- Focused Vitest for paths, resolver, offers carousel and map — 19/19.
- `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check` and
  `pnpm format:check` passed; Astro reported 0 diagnostics.
- `pnpm build` passed and generated 39 pages with staged media optimization.
- HTTPS-only build against an isolated runtime content copy passed with
  `Staged 0 runtime media files.`
- Chromium E2E showed 15/15 passing assertions. The Playwright parent remained
  alive after the last test in this Windows session and required manual
  interruption, so the process exit was not clean.

Astro 7.4.12 `glob()`/`getImage()` behavior was checked with Context7. No model
escalation or delegation was needed.

Follow-up after the task commit: browser-reported 404s from the about carousel
were traced to `ImageCarouselSlide` bypassing the shared media resolver. The
slide now uses `getImageMetadata`; resolver path mapping and optimized carousel
output have regression tests. Dev HTML contains Astro `/_image` candidates for
the three runtime carousel images, and a `neon-demo` WebP candidate returned
HTTP 200.
