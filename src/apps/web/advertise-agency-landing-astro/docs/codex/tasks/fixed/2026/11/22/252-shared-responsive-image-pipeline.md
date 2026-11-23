# 252 - Общие правила вывода адаптивных изображений

- **Executor:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `high`.

Статус — fixed по указанию пользователя. Создано 2026-11-22.

Общие требования и порядок работ описаны в
[мастер-задаче 251](../../../../todo/251-responsive-images-master.md).

## Scope

- Проверить текущий контракт `ResponsiveImage.astro`, `resolveImage.ts`,
  `getImageMetadata` и их вызывающий код.
- Учесть растры из `src/assets/`, provision-ресурсы из `public/`,
  внешние URL и SVG. Сохранить fixture build с синтетическими исходниками.
- Сохранить размеры, кадрирование, fallback и явный выбор приоритета.

## Execution

- [x] Перенести задачу в `todo`, сверить ссылки и прочитать применимые правила.
- [x] Применить `astro-best-practices` и `ponytail`. Исполнение и тестирование
      выполнены субагентом Luna (`gpt-6-luna`), reasoning: `high`.
- [x] Составить карту маршрутов, источников, размеров слотов и приоритетов с
      учётом CSS, MDX, постеров и клиентского назначения URL.
- [x] Снять baseline `currentSrc`, network, CLS и LCP для pre-change кода в
      изолированной temp-копии Git HEAD с synthetic fixture build. Повторить
      по три cold captures на route; сохранены provenance и ranges.
- [x] Сверить [руководство Astro по изображениям][astro-images].
- [ ] Проверить версионные детали `astro:assets` через Context7. Resolver
      отработал, каталог Astro перечисляет v6/v5/v4; запрос v7 завершился
      transport error, retry v6 прошел. Документация точной версии 7.4.12
      недоступна.
- [x] Доработать общий renderer/resolver. Проверить маленький исходник,
      известный CDN, одиночный URL и отсутствующий ассет.
- [x] Прогнать затронутые тесты и целевые браузерные сценарии из задачи 251.
- [x] Проверить собственный diff и записать модели, команды и результаты
      в Handoff.
- [x] Независимый review выполнен субагентом Luna (`gpt-6-luna`), reasoning:
      `high`; замечаний по реализации нет. no-JS failure объяснен mismatch
      существующего теста и fixture: ожидается 3 слайда, получено 8.

## Acceptance

- [x] Карта покрывает известные источники и служит входом для задач
      250 и 253–256.
- [x] Тесты подтверждают `srcset`, `sizes`, отсутствие upscale,
      зарезервированные размеры, lazy по умолчанию и eager
      для критичного случая.
- [x] Правила provision и поведение источника без вариантов проверены
      на синтетических данных.
- [x] Целевые тесты и browser scenarios для общего media renderer пройдены.
      Несвязанный no-JS carousel failure описан в Handoff.

## Handoff

Задача перенесена в `fixed/2026/11/22` по прямому указанию пользователя, не как
подтверждение полного acceptance. Реализация и независимый review завершены;
замечаний по реализации нет. Проверка точной документации Astro 7.4.12 через
Context7 остается незавершенным пунктом. Изменения относятся только к общему
media renderer/resolver.

Модель: субагент Luna (`gpt-6-luna`), reasoning: `high`; исполнитель и тестер
работали последовательно. Независимый reviewer Luna high не нашел замечаний
по реализации. Browser failures относятся к существующему тесту OffersCarousel:
он ожидает 3 слайда, fixture содержит 8. Официальное руководство Astro:
`https://docs.astro.build/en/guides/images/`.

Карта источников и presentation contracts:
- `/`: IntroductionPhoto принимает локальный растровый asset, использует
  `46vw/100vw`, eager/high. OffersCarousel принимает локальные, public или
  внешние URL, desktop/mobile ветки `picture`, полный слот и priority только
  для явно выбранного первого изображения.
- `/`: PricingExample принимает локальный растр либо URL, слот
  `34vw/44vw/80vw`, lazy; focal points и aspect ratio задаёт компонент.
- `/services/**`, `/projects/**`: CatalogCard передаёт MediaImage в
  ResponsiveImage; локальные растры, public URL и remote URL, размеры
  `368px/46vw/94vw`, lazy, crop и focal points из props.
- `/articles/**`: ограниченные MDX image/gallery blocks рендерятся через
  ImageGallery и ResponsiveImage. Tile slot зависит от CSS-сетки, обычно
  `94vw`; первый tile получает priority только по явному prop. Resolver
  оптимизирует `src/assets` растр, сохраняет public/remote URL и выпускает SVG
  как URL. Клиентская галерея подменяет URL только в открытом dialog.
- `/articles/**`: VideoBlock передает authored poster нативному `video`; размеры
  frame сохраняются через aspect ratio, poster не получает responsive srcset.
- PhotoGrid, shell icons/logos и CSS `url()` остаются отдельными нативными
  отображениями; это не потребитель ResponsiveImage. В текущем конфиге нет
  настроенного внешнего image CDN.

Проверки: `pnpm.cmd exec vitest run src/components/ui/media/resolveImage.test.ts
src/components/ui/media/ResponsiveImage.test.ts` — 11/11; `pnpm.cmd check` — 0
errors/warnings/hints и source style 4/4; `pnpm.cmd test:types` — pass;
Prettier и `pnpm.cmd check:style` — pass. Fixture browser run прошел gallery и
responsive specs на Chromium/Firefox/WebKit, включая 320/375/1440px и failed
media geometry. Общий запуск трех spec-файлов: 138 passed, 3 failed в одном
несвязанном noJavascript OffersCarousel assertion: ожидает 3 slides, fixture
содержит 8 (`tests/e2e/noJavascript.spec.ts:19`). No-JS gallery прошла.
Выполнено 9 cold captures: 3 независимых Chromium process/context на route.
Artifact: `output/task252/baseline.json` (ignored local evidence); runner:
`output/task252/captureBaseline.mjs`. Всего 180 image elements и 45 requests,
все завершились HTTP 200.

Median (range) по routes:
- `/` `1440x900`: LCP `324ms` (`316–348`), CLS `0.00525165`
  (`0.00525165–0.02022653`).
- `/projects/1/` `375x900`: LCP `200ms` (`196–256`), CLS `0.05456345`
  (стабильно во всех runs).
- `/services/neon/` `375x900`: LCP `184ms` (`168–184`), CLS `0`
  (стабильно в этой серии).

Per-run данные сохраняют `currentSrc`, `sizes`, `loading`, natural/rendered
dimensions и request URL/status. Offscreen lazy `currentSrc` пустой. Source
provenance: чистый Git archive до 252, commit `81fb7ef247b8`; renderer blobs
`6e6239983214` и `277329c80f87`. Astro `7.4.12`, Chromium
`156.0.8078.4`; synthetic fixtures, external HTTP(S) заблокирован.

Обе boundary проверки `>=1000` и `>=5000` и unit self-check прошли. Build
запускался через `node scripts/e2eServer.mjs`; оптимизированные image files
переиспользовали cache entries, routes были повторно измерены. Temp preview
остановлен. Предыдущая серия отличалась, включая service CLS `0`; fixture
метрики вариативны, performance claim не делается. Production data и
post-change comparison отсутствуют.

Playwright CLI завис на package resolution; использован установленный
Playwright API/Chromium.

[astro-images]: https://docs.astro.build/en/guides/images/
