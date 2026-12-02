# 329 — Карусель изображений

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 5 файлов, 27.9 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/ui/carousel/common/CarouselDot.astro`
- `src/components/ui/carousel/common/CarouselDots.astro`
- `src/components/ui/carousel/image-carousel/CarouselControl.astro`
- `src/components/ui/carousel/image-carousel/ImageCarousel.astro`
- `src/components/ui/carousel/image-carousel/ImageCarouselSlide.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Проверить глобальные зависимости слайдов от `data-ready`, `aria-hidden` и
      `data-exiting`, а также отключение анимации точек.
- [ ] Убрать только дубли и селекторы, которые можно перенести к владельцу без
      изменения состояний.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [media/carousel](../../../../tests/e2e/media/carousel.spec.ts)
  - [media/gallery](../../../../tests/e2e/media/gallery.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Панельная и обычная компоновка, старт без JS, активный
      слайд, элементы управления и reduced motion.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
