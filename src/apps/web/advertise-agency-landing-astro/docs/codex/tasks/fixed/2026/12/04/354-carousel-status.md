# 354 — Добавить панель состояния CarouselStatus

- **Executor:** Sol (`gpt-6.2-sol`), reasoning `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning `medium`.

Status: fixed (archived at user request)

## Scope

- Создать `src/components/ui/carousel/common/CarouselStatus.astro` по
  [локальному макету][mockup]. Панель содержит кнопку паузы и воспроизведения
  с внешним кольцом, ряд индикаторов и счётчик `текущий / всего`.
- Брать все иконки панели из `@lucide/astro`. Для кнопки использовать `Pause`
  и `Play`.
- Добавить в `CylinderCarousel` проп `indicatorVariant?: "dots" | "status"`.
  По умолчанию использовать `"dots"`. В `OffersCarouselView` включить
  `"status"`.
- Показывать выбранный вариант при `showIndicators=true` и двух или более
  слайдах. При `autoplay=false` панель содержит индикаторы и счётчик.
- Плавно менять ширину полосы от начала ряда до позиции текущего слайда.
  При переходе назад полоса сужается, при переходе с последнего на первый
  сразу сбрасывается до ширины первой позиции. Полосу и счётчик обновлять
  из текущего индекса при любом способе переключения.
- При `manualNavigation=true` каждая позиция доступна для выбора, включая
  позиции под полосой. Добавить доступные имена, видимый фокус и область
  нажатия от 44 × 44 px. При `manualNavigation=false` позиции пассивны.
- На узком экране ряд прокручивается горизонтально. Кнопка и счётчик
  остаются видимыми. Использовать семантические цвета обеих тем.
- Заполнять внешнее кольцо по часовой стрелке с постоянной скоростью.
  Доля заполнения равна доле прошедшего времени от полного `intervalMs`.
  Полная окружность соответствует моменту автоматического перехода.
- Привязать заполнение к таймеру `CylinderCarousel`. При отмене таймера
  кольцо останавливается, при новом отсчёте начинает с нуля. После ручного
  или автоматического перехода кольцо стартует вместе со следующим таймером.
- Кнопка «Пауза» останавливает автопрокрутку до явного возобновления.
  «Возобновить» начинает полный интервал, когда действующие условия
  карусели разрешают автопрокрутку. Доступное имя отражает действие кнопки.
- При `prefers-reduced-motion` полоса меняет ширину мгновенно, кольцо
  остаётся статичным.

## Execution

- [ ] Прочитать применимые [правила][rules]. Применить
      `astro-best-practices` и `ponytail`, для браузерной проверки `playwright`.
      Реализация — Sol medium, тестирование и ревью — Luna medium.
      Роли можно выполнять последовательно в одном сеансе.
- [ ] Собрать `CarouselStatus`, подключить оба варианта в `CylinderCarousel`
      и выбрать панель в `OffersCarouselView`.
- [ ] Связать полосу, счётчик, паузу и кольцо с текущим индексом и жизненным
      циклом существующего таймера. Проверить очистку при отключении карусели.
- [ ] Обновить затронутые компонентные проверки и проверки браузерной логики
      рядом с исходниками. Покрыть тайминг управляемыми таймерами.
- [ ] Пройти браузерную приёмку и выполнить `pnpm verify`. Просмотреть diff,
      записать в Handoff команды, результаты, фактические роли и ограничения.

## Acceptance

- [ ] По умолчанию видны прежние точки, а в разделе предложений видна новая
      панель. При `showIndicators=false` или одном слайде панель скрыта.
- [ ] Полоса растёт, сужается и сбрасывается по описанным правилам.
      Счётчик совпадает с показанным слайдом после всех способов перехода.
- [ ] Ручной выбор работает для всех позиций, в том числе под полосой.
      Пассивные индикаторы исключены из порядка фокуса.
- [ ] Через половину интервала заполнена половина кольца. При полном обороте
      начинается автоматический переход. Ручной выбор отменяет старый отсчёт.
- [ ] Пауза останавливает кольцо и автопрокрутку. Возобновление запускает
      отсчёт с нуля. Иконка Lucide и доступное имя меняются вместе.
- [ ] Проверены обе темы, узкий экран, клавиатура, видимый фокус и режим
      уменьшенного движения. `pnpm verify` проходит.

[mockup]: ../../../../../../../output/claude_code/new_theme/carousel_control.png
[rules]: ../../../../../rules/index.md

## Handoff

Implementation in progress. CarouselStatus and timer integration added; focused component and runtime tests passed after updating the offers selector. Astro check passed. Full verification and browser acceptance remain pending; review timing, wrap transitions, themes, keyboard and reduced motion before completion. No delegation; primary agent performed implementation and checks. .codex/TASKS.md is read-only in this environment.


User instruction: do not run the full test suite automatically for this task; run only tests directly related to the fixes. Full verification remains incomplete.


Indicator runtimes now use a shared controller and factory; CylinderCarousel owns the timer and selection. Focused indicator/carousel tests passed (35 tests), followed by the updated runtime integration suite (9 tests); pnpm check, targeted ESLint and component colocation passed. Browser acceptance remains open. No delegation.


Cylinder runtime rendering and autoplay were extracted into separate modules. Focused carousel and indicator tests passed (14 files, 27 tests); targeted ESLint and pnpm check passed. Browser acceptance and full verification remain pending under the user constraint. No delegation.

Adjusted progress bar geometry to align with marker edges. Focused tests passed (3 files, 12 tests), targeted ESLint passed, and Chromium geometry was checked for three positions.

Compacted status panel and constrained its grid column; marker centers are 22px apart. Focused tests passed (5 files, 10 tests), targeted ESLint passed, and Chromium layout was checked at 240px container width. Position buttons are 22px wide by user-requested compact spacing.

Renamed the progress ring class to avoid the global ring utility and reset its animation on completion and slide changes. Focused tests (12 tests), targeted ESLint, and pnpm check passed.

Synchronized ring animation start with the document timeline and verified repeated animation/reset in Chromium. Focused autoplay and indicator tests passed (12 tests), including hidden-page and viewport behavior; targeted ESLint and pnpm check passed.

Removed hover-based autoplay suspension so a stationary desktop pointer does not prevent startup or restart. Focus, explicit pause and visibility restrictions remain. Focused tests passed (13 tests) and targeted ESLint passed. Headless hover verification was inconclusive.

Fixed autoplay restart after pointer dragging focuses the carousel root; keyboard and descendant focus still pause it. Focused tests and ESLint passed; Chromium verified short and completed mouse drags.

Related verification: 73 Vitest tests in 23 files passed; carousel Playwright spec passed 36 tests across Chromium, Firefox and WebKit; 9 related nested ImageCarousel browser tests passed in the same browsers. Updated obsolete offers selectors in carousel browser tests; targeted ESLint and component test colocation passed. Full project verification remains excluded by user instruction; ring browser acceptance and 44px position target requirement remain open.

Archived at user request; unresolved acceptance and verification items remain unchecked.
