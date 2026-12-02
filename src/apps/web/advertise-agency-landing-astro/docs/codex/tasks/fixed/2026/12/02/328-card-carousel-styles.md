# 328 — Карусель карточек, цены и миниатюры

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: todo.

## Scope

- `src/components/ui/carousel/card-carousel/CardCarousel.astro`
- `src/components/ui/carousel/card-carousel/CarouselControl.astro`
- `src/components/sections/pricing/PricingExamplesSection.astro`
- `src/components/sections/pricing/PricingExample.astro`
- `src/components/ui/media/ImageGalleryLightbox.astro`
- `src/components/ui/media/ImageGalleryThumbnail.astro`
- `src/components/sections/business-solutions/BusinessSolutionsSection.astro`
- `src/components/sections/ordering-process/OrderingProcessSection.astro`
- `src/components/sections/production-and-guarantees/ProductionGuidance.astro`
- `src/components/sections/production-and-guarantees/ProductionAndGuaranteesSection.astro`

## Execution

Роли выполняются последовательно. Для правок применить `ponytail` и
`astro-best-practices`.

- [x] Перенести визуальные состояния стрелок в `CarouselControl`, сохранив позиционирование у `CardCarousel`.
- [x] Передавать ширину элементов `PricingExamplesSection` через корень `CardCarousel`. Перенести правило единственного элемента дорожки в `CardCarousel`.
- [x] Перевести кадрирование `PricingExample` на параметры `ResponsiveImage` из задачи [327](327-responsive-image-styles.md).
- [x] Задать геометрию полосы миниатюр `ImageGalleryLightbox` через `CardCarousel`, а ширину миниатюры через `ImageGalleryThumbnail`.
- [x] Объединить общие декларации закрытия и стрелок лайтбокса, включая видимый фокус.
- [x] Передать размеры списка `BusinessSolutionsSection` через параметры `CardCarousel`.
- [x] Передать ширину карточек и последний отступ `OrderingProcessSection` через параметры `CardCarousel`.
- [x] Перевести `ProductionGuidance` с внутренних селекторов viewport и дорожки на параметры `CardCarousel`.
- [x] Применять оформление `.production-action` через класс самой кнопки.

## Acceptance

- [ ] Карточки и миниатюры сохраняют размеры, интервалы и состояния кнопок на узких и широких экранах. Фото цен и действия секций сохраняют оформление.

## Handoff

Заполнить при выполнении задачи.

