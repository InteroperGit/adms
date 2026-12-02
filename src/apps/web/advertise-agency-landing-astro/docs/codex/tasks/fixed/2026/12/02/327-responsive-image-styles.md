# 327 — Кадрирование изображений и контролы галерей

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: перенесена в fixed по запросу пользователя; приёмка не завершена.

## Scope

- `src/components/ui/media/ResponsiveImage.astro`
- `src/components/ui/PhotoGrid.astro`
- `src/components/ui/media/ImageGalleryTiles.astro`
- `src/components/ui/media/ImageGalleryCard.astro`
- `src/components/ui/carousel/image-carousel/ImageCarousel.astro`
- `src/components/ui/carousel/image-carousel/ImageCarouselSlide.astro`
- `src/components/ui/carousel/common/CarouselDot.astro`
- `src/components/ui/carousel/cylinder-carousel/CylinderCarousel.astro`
- `src/components/sections/offers-carousel/OffersCarouselView.astro`
- `src/components/sections/introduction/IntroductionPhoto.astro`
- `src/components/sections/contacts/ContactsMap.astro`

## Execution

Роли выполняются последовательно. Для правок применить `ponytail` и
`astro-best-practices`.

- [x] Передавать настройки пропорций, скругления и кадрирования через CSS-переменные корня `ResponsiveImage`.
- [x] Перевести `PhotoGrid` на переменные `ResponsiveImage` вместо селектора внутреннего фрейма.
- [x] Перевести `ImageGalleryCard` на переменные `ResponsiveImage` и держать стили одиночной плитки и её hover в карточке.
- [x] Задавать размеры плиток в `ImageGalleryTiles` через их корневые элементы.
- [x] Передать параметры кадрирования `IntroductionPhoto` через `ResponsiveImage`.
- [x] Свести повторяющиеся правила фрейма в `ContactsMap` и передать кадрирование карты через `ResponsiveImage`.
- [x] Объединить повторные правила стрелок в `ImageCarousel` и изображения в `ImageCarouselSlide`, сохранив каскад.
- [x] Управлять анимацией `CarouselDot` через CSS-переменную от `ImageCarousel` вместо селектора `data-animation`.
- [x] Передавать размер и интервалы точек из `OffersCarouselView` через корень `CylinderCarousel`.

## Acceptance

- [ ] Сетка, одиночные плитки, фото и карта сохраняют размеры и кадрирование. Стрелки, точки и слайды сохраняют оформление и переходы.

## Handoff

- Изменения внесены в компоненты из Scope. Для точек предложения размер,
  интервал и нижний отступ передаются через CSS-переменные; сохранены прежние
  значения. После этой правки прошли `pnpm format`, 12 адресных тестов и
  `pnpm verify:css`.
- После последних правок выполнены `pnpm format`, четыре адресных теста и
  `pnpm verify:css`. Ранее прошли 42 адресных теста и этапы полной проверки до
  E2E: тесты, coverage, сборка и проверка качества; последующие
  правки означают, что это не полная проверка окончательного состояния.
- Полная проверка остановлена по просьбе пользователя. В браузерных тестах
  выявлены смещение изображения на 1 px при циклическом переходе, нулевая
  непрозрачность стрелки в Firefox и неоднозначный `.header-brand` в тесте
  темы. Два теста карусели повторно воспроизвели ошибку в Firefox; причины
  требуется установить адресно до приёмки.
- 2026-12-02: задача перенесена в fixed по просьбе пользователя без повторного
  запуска полной проверки; критерий приёмки остаётся открытым.
