# 291 - Карусель превью в ImageGalleryLightbox

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Scope

- Заменить горизонтальную линейку изображений под основным изображением
  лайтбокса на существующий `CardCarousel`.
- Убрать видимую полосу прокрутки и увеличить превью с 4,5 × 3 до 6 × 4 rem,
  адаптируя размеры и отступы для небольших экранов.
- Скрыть стрелки карусели на всех экранах и расширить область превью; сохранить выбор изображения,
  выделение текущего превью и прокрутку к нему при открытии и переключении.
- Исключить выделение изображений при двойном нажатии на кнопки карусели и
  отделить заметную внешнюю рамку от изображений без внутренних чёрных отступов.
- Исключить выделение основной картинки при двойном нажатии на её стрелки.
- Оформить всю карусель превью как скруглённую полупрозрачную панель с тонкой
  границей и отступом от изображений.
- Удалить подпись изображения внутри лайтбокса и связанную с ней логику;
  сохранить подписи вне лайтбокса, alt и объявления о текущем изображении.
- Сохранить поведение пустой галереи и режима одиночного изображения, а также
  доступность управления мышью, касанием и клавиатурой.

## Execution

- [x] Прочитать применимые правила проекта и использовать навыки ponytail и
      astro-best-practices; проверить существующие компоненты и их контракты.
- [x] Sol, medium: подключить `CardCarousel`, адаптировать разметку и стили
      превью и удалить вывод подписи и устаревшую логику лайтбокса.
- [x] Обновить затронутые компонентные и runtime-тесты, проверить поведение в
      браузере и запустить `pnpm verify`; результаты и ограничения записаны ниже.
- [x] Проверить diff, доступность, результаты и критерии приёмки;
      записать фактические модели, команды, результаты и ограничения в Handoff.
- [x] Основному агенту согласовать результаты и завершить handoff; отдельное
      делегирование не обязательно.

## Acceptance

- [x] Под основным изображением отображается `CardCarousel` с увеличенными
      превью без видимой полосы прокрутки и стрелок на всех размерах экрана.
- [x] Выбор превью и навигация синхронизируют основное изображение, выделение
      и положение выбранного превью, в том числе после открытия диалога.
- [x] Подписи в лайтбоксе отсутствуют; alt, live-объявления и подписи вне
      лайтбокса сохранены.
- [x] Пустой и одиночный варианты работают без ошибок; клавиатура, фокус,
      закрытие, мышь и касание работают на узких и коротких экранах.
- [ ] Затронутые тесты и полный `pnpm verify` пройдены; результаты и возможные
      ограничения записаны в Handoff.

## Handoff

- Archived at the user's request with the full verification acceptance item
  still open; the failed checks and browser limitation are documented below.
- Primary GPT-6 agent performed implementation, testing and review without
  delegation; the exact model variant and reasoning effort were not exposed.
- The modal uses `CardCarousel` and selectable thumbnails, hides the scrollbar,
  retains announcements and focus restoration, and removes modal captions.
  Carousel arrows are absent at every viewport width, and the preview area uses
  the available space. Repeated presses on shared carousel controls do not
  select cards. The selected thumbnail has a separate external outline without
  internal padding or a dark border.
- Fixture builds no longer delete generated runtime media. The E2E Vite config
  excludes generated media from asset globs. The affected runtime file was
  restored and the live `/projects/2/` page returned HTTP 200 after an E2E build.
- Focused Vitest: 35 passed, then 26 affected tests passed after mobile changes.
  `node --test scripts/e2eConfig.test.mjs` passed. Chromium and WebKit gallery:
  14 scenarios each passed. The final two mobile and desktop interaction
  scenarios passed in Chromium, Firefox and WebKit (6 total), as did the short
  mobile viewport scenario. An earlier Firefox run crashed when creating pages;
  the full browser matrix completed with one worker: 445 passed, 6 skipped,
  and 5 failed (header scroll in all three browsers, ordering and pricing
  carousel interactions in Chromium).
- `pnpm verify` stops at format:check on 17 unrelated files. Separate lint,
  boundary, content, Astro, type and component-colocation checks passed.
  Coverage run: 1024 passed, 6 failed; the affected gallery block test was
  corrected and passed separately, while 5 failures remain in unrelated pricing
  and catalog tests. No coverage report was produced. Build passed;
  `verify:quality` failed on project 2 lead-image priority.
- After the final layout change, all 45 gallery browser scenarios passed in
  Chromium, Firefox and WebKit, and 13 focused component/runtime tests passed.
  Changed-file formatting and `git diff --check` passed. Full verification
  remains blocked by the unrelated failures described above.
- The subsequent outer carousel frame passed 9 focused browser scenarios across
  Chromium, Firefox and WebKit, including a short mobile viewport.
- The softened, rounded carousel panel passed the same 9 browser scenarios and
  changed-file formatting checks.
- Double-click navigation was checked against the running project in Chromium
  and WebKit; both passed. Firefox crashed while creating a page. The isolated
  Playwright fixture server timed out on startup; 16 focused Vitest tests passed.

