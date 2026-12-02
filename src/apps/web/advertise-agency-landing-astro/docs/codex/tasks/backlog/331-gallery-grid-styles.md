# 331 — Галерея и сетка плиток

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: backlog. В группе 4 файлов, 10.7 тыс. символов исходников.

## Scope

- Проверить владение стилями в перечисленных компонентах.
- Сохранить вычисленный CSS, публичные контракты, темы и доступность.
- Проверить потребителей затронутых классов, слотов и CSS-переменных.

- `src/components/ui/media/ImageGallery.astro`
- `src/components/ui/media/ImageGalleryCard.astro`
- `src/components/ui/media/ImageGalleryTiles.astro`
- `src/components/ui/media/ImageGalleryViewSwitcher.astro`

## Execution

Применить `ponytail`, `astro-best-practices` и для браузера `playwright`.
Роли выполняются последовательно в рамках задачи. Порядок и правила
сравнения описаны отдельно. [общий план](../plan/20261202-component-style-refactoring.md)

Сначала сверить контракты по задачам [327](./327-responsive-image-styles.md).

- [ ] Зафиксировать исходное оформление и найти потребителей селекторов.
- [ ] Разобрать `:global()` для плитки, фрейма, картинки и переключателя.
- [ ] Закрепить размеры сетки и одиночной плитки в её владельце.
- [ ] Проследить, как режимы галереи используют общий ResponsiveImage.
- [ ] При изменениях выполнить `pnpm format`, затронутые компонентные
      тесты и `pnpm verify:css`. Запустить выбранные сценарии командой
      `pnpm test:e2e <пути к spec-файлам>` (пути от корня проекта).

  - [media/gallery](../../../../tests/e2e/media/gallery.spec.ts)
  - [content/contentMedia](../../../../tests/e2e/content/contentMedia.spec.ts)
  - [noJavascript](../../../../tests/e2e/noJavascript.spec.ts)

- [ ] Сверить браузерный результат, проверить итоговый diff и выполнить
      обязательные проверки по правилам проекта. [проверки проекта](../../rules/verification.md)

## Acceptance

- [ ] У каждого изменённого свойства определён владелец. Сохранённые
      переопределения и контракты с потомками объяснены в Handoff.
- [ ] Проверены сценарии из списка. Один и несколько элементов, плитки и карточки,
      подписи, переключение, длинный текст и вывод без JS.
- [ ] Для каждого файла записано, какие правки внесены или почему его
      текущие стили оставлены. Результаты проверок занесены в Handoff.

## Handoff

Заполнить при выполнении задачи.
