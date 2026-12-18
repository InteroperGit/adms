# `src/components/ui/`

[Back to the project file index](project-index.md)

- [`src/components/ui/Badge.astro`](../../src/components/ui/Badge.astro) —
  Renders Badge with content supplied through its slot.
- [`src/components/ui/Badge.test.ts`](../../src/components/ui/Badge.test.ts) —
  Checks `renders a non-interactive badge`.
- [`src/components/ui/Breadcrumbs.astro`](../../src/components/ui/Breadcrumbs.astro)
  — Renders Breadcrumbs using `@/components/ui/Link.astro`.
- [`src/components/ui/Breadcrumbs.test.ts`](../../src/components/ui/Breadcrumbs.test.ts)
  — Checks `renders ordered ancestors and one nonlinked current page` and
  `renders caller-owned link attributes`.
- [`src/components/ui/Button.astro`](../../src/components/ui/Button.astro) —
  Renders Button with content supplied through its slot.
- [`src/components/ui/Button.test.ts`](../../src/components/ui/Button.test.ts) —
  Checks `defaults to a native primary medium button with slot content` and
  `passes hidden, aria, data and reset attributes through`.
- [`src/components/ui/Card.astro`](../../src/components/ui/Card.astro) — Renders
  Card with content supplied through its slot.
- [`src/components/ui/Card.test.ts`](../../src/components/ui/Card.test.ts) —
  Checks `renders slot content in a div by default` and
  `forwards classes and attributes to an article`.
- [`src/components/ui/DataTable.astro`](../../src/components/ui/DataTable.astro)
  — Renders Data Table.
- [`src/components/ui/DataTable.test.ts`](../../src/components/ui/DataTable.test.ts)
  — Checks `renders the shared table with accessible labels and numeric values`.
- [`src/components/ui/Disclosure.astro`](../../src/components/ui/Disclosure.astro)
  — Renders Disclosure with content supplied through its slot.
- [`src/components/ui/Disclosure.test.ts`](../../src/components/ui/Disclosure.test.ts)
  — Checks `renders a closed native disclosure with its summary and slot`.
- [`src/components/ui/Heading.astro`](../../src/components/ui/Heading.astro) —
  Renders Heading from component props.
- [`src/components/ui/Heading.test.ts`](../../src/components/ui/Heading.test.ts)
  — Checks `renders multiple accents and preserves intervening text`.
- [`src/components/ui/IconBadge.astro`](../../src/components/ui/IconBadge.astro)
  — Renders Icon Badge from component props.
- [`src/components/ui/IconBadge.test.ts`](../../src/components/ui/IconBadge.test.ts)
  — Checks `renders the shared decorative contact icon`.
- [`src/components/ui/Link.astro`](../../src/components/ui/Link.astro) — Renders
  Link with content supplied through its slot.
- [`src/components/ui/Link.test.ts`](../../src/components/ui/Link.test.ts) —
  Checks `forwards native attributes, classes, and slot content` and
  `keeps the link presentation self-contained`.
- [`src/components/ui/PhotoGrid.astro`](../../src/components/ui/PhotoGrid.astro)
  — Renders Photo Grid using `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/ui/PhotoGrid.test.ts`](../../src/components/ui/PhotoGrid.test.ts)
  — Checks `keeps photo alternatives, dimensions and captions together` and
  `omits the grid when there are no photos`.
- [`src/components/ui/Section.astro`](../../src/components/ui/Section.astro) —
  Renders Section using `@/components/ui/Button.astro`.
- [`src/components/ui/Section.test.ts`](../../src/components/ui/Section.test.ts)
  — Checks `omits absent heading and subtitle while retaining the slot` and
  `places a named section heading and subtitle before its slot`.
- [`src/components/ui/Stats.astro`](../../src/components/ui/Stats.astro) —
  Renders Stats from component props.
- [`src/components/ui/Stats.test.ts`](../../src/components/ui/Stats.test.ts) —
  Checks `keeps values paired with labels in order` and
  `renders an empty definition list`.
- [`src/components/ui/Tooltip.astro`](../../src/components/ui/Tooltip.astro) —
  Renders Tooltip with content supplied through its slot.
- [`src/components/ui/Tooltip.test.ts`](../../src/components/ui/Tooltip.test.ts)
  — Checks `renders tooltip metadata around slotted content`.
- [`src/components/ui/carousel/card-carousel/CardCarousel.astro`](../../src/components/ui/carousel/card-carousel/CardCarousel.astro)
  — Renders Card Carousel using `./CarouselControl.astro`.
- [`src/components/ui/carousel/card-carousel/CardCarousel.test.ts`](../../src/components/ui/carousel/card-carousel/CardCarousel.test.ts)
  — Checks `renders caller cards in an accessible scroll region` and
  `renders accessible arrow buttons when controls are enabled`.
- [`src/components/ui/carousel/card-carousel/CarouselControl.astro`](../../src/components/ui/carousel/card-carousel/CarouselControl.astro)
  — Renders Carousel Control from component props.
- [`src/components/ui/carousel/card-carousel/CarouselControl.test.ts`](../../src/components/ui/carousel/card-carousel/CarouselControl.test.ts)
  — Checks `renders a labeled circular arrow for card navigation`.
- [`src/components/ui/carousel/card-carousel/cardCarouselRuntime.test.ts`](../../src/components/ui/carousel/card-carousel/cardCarouselRuntime.test.ts)
  — Checks `restores native touch behavior when enhancement ends` and
  `reveals controls and disables arrows at the scroll boundaries`.
- [`src/components/ui/carousel/card-carousel/cardCarouselRuntime.ts`](../../src/components/ui/carousel/card-carousel/cardCarouselRuntime.ts)
  — Exposes `initializeCardCarousels`, `initializeCardCarousel`.
- [`src/components/ui/carousel/common/indicators/carousel-dots/CarouselDot.astro`](../../src/components/ui/carousel/common/indicators/carousel-dots/CarouselDot.astro)
  — Renders Carousel Dot from component props.
- [`src/components/ui/carousel/common/indicators/carousel-dots/CarouselDot.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-dots/CarouselDot.test.ts)
  — Checks `renders a labeled button linked to its slide` and
  `renders passive markers without interactive semantics`.
- [`src/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.astro`](../../src/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.astro)
  — Renders Carousel Dots using `./CarouselDot.astro`.
- [`src/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.test.ts)
  — Checks `groups manual dots in item order with matching slide targets` and
  `hides passive dots from the accessibility tree`.
- [`src/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime.test.ts)
  — Checks `updates selection and removes its click handlers on cleanup`.
- [`src/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime.ts`](../../src/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime.ts)
  — Exposes `createDotsIndicator`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselPlayback.astro`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselPlayback.astro)
  — Renders Carousel Playback using `./CarouselProgressRing.astro`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselPlayback.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselPlayback.test.ts)
  — Checks `renders the playback action and decorative progress ring`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselPositions.astro`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselPositions.astro)
  — Renders Carousel Positions from component props.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselPositions.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselPositions.test.ts)
  — Checks `renders named controls for each position` and
  `renders passive positions outside the focus order`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselProgressRing.astro`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselProgressRing.astro)
  — Renders Carousel Progress Ring.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselProgressRing.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselProgressRing.test.ts)
  — Checks `renders a decorative normalized circle for timer progress`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.astro`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.astro)
  — Renders Carousel Status using `./CarouselPlayback.astro`,
  `./CarouselPositions.astro`.
- [`src/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.test.ts)
  — Checks `renders accessible position controls and autoplay toggle` and
  `renders passive positions without an autoplay toggle`.
- [`src/components/ui/carousel/common/indicators/carousel-status/carouselStatusRuntime.test.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/carouselStatusRuntime.test.ts)
  — Checks `synchronizes status, playback, animation and cleanup`.
- [`src/components/ui/carousel/common/indicators/carousel-status/carouselStatusRuntime.ts`](../../src/components/ui/carousel/common/indicators/carousel-status/carouselStatusRuntime.ts)
  — Exposes `createStatusIndicator`.
- [`src/components/ui/carousel/common/indicators/indicatorRuntime.test.ts`](../../src/components/ui/carousel/common/indicators/indicatorRuntime.test.ts)
  — Checks `selects the registered implementation or returns null`.
- [`src/components/ui/carousel/common/indicators/indicatorRuntime.ts`](../../src/components/ui/carousel/common/indicators/indicatorRuntime.ts)
  — Exposes `CarouselIndicator`, `IndicatorCallbacks`, `createIndicator`.
- [`src/components/ui/carousel/cylinder-carousel/CarouselControl.astro`](../../src/components/ui/carousel/cylinder-carousel/CarouselControl.astro)
  — Renders Carousel Control with content supplied through its slot.
- [`src/components/ui/carousel/cylinder-carousel/CarouselControl.test.ts`](../../src/components/ui/carousel/cylinder-carousel/CarouselControl.test.ts)
  — Checks `renders a transparent-background cylinder arrow` and
  `renders a supplied arrow icon instead of the fallback`.
- [`src/components/ui/carousel/cylinder-carousel/CylinderCarousel.astro`](../../src/components/ui/carousel/cylinder-carousel/CylinderCarousel.astro)
  — Renders Cylinder Carousel using `./CarouselControl.astro`,
  `@/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.astro`,
  `@/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.astro`.
- [`src/components/ui/carousel/cylinder-carousel/CylinderCarousel.test.ts`](../../src/components/ui/carousel/cylinder-carousel/CylinderCarousel.test.ts)
  — Checks `renders factory items in order inside accessible slides` and
  `renders common controls with server-rendered dots`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselAutoplay.test.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselAutoplay.test.ts)
  — Checks `pauses, resumes and cleans up autoplay` and
  `resumes while the playback button retains focus`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselAutoplay.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselAutoplay.ts)
  — Exposes `createAutoplay`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselGeometry.test.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselGeometry.test.ts)
  — Checks
  `calculates preview widths and cyclic offsets at viewport boundaries`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselGeometry.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselGeometry.ts)
  — Exposes `calculateGeometry`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselGestures.test.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselGestures.test.ts)
  — Checks `ignores interactive targets and removes listeners on abort`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselGestures.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselGestures.ts)
  — Exposes `bindGestures`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselRender.test.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselRender.test.ts)
  — Checks `renders the active slide and makes other slides inert`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselRender.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselRender.ts)
  — Exposes `createSlideRenderer`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselRuntime.test.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselRuntime.test.ts)
  — Checks `synchronizes the status indicator with rotation and cleanup` and
  `keeps autoplay paused until explicitly resumed`.
- [`src/components/ui/carousel/cylinder-carousel/cylinderCarouselRuntime.ts`](../../src/components/ui/carousel/cylinder-carousel/cylinderCarouselRuntime.ts)
  — Implements `DEFAULT_INTERVAL_MS`, `MINIMUM_SLIDES`,
  `TRANSITION_FALLBACK_MS`, `REDUCED_MOTION_QUERY`.
- [`src/components/ui/carousel/image-carousel/CarouselControl.astro`](../../src/components/ui/carousel/image-carousel/CarouselControl.astro)
  — Renders Carousel Control.
- [`src/components/ui/carousel/image-carousel/CarouselControl.test.ts`](../../src/components/ui/carousel/image-carousel/CarouselControl.test.ts)
  — Checks `renders gallery arrows with their local markers` and
  `renders the lightbox close action without arrow markers`.
- [`src/components/ui/carousel/image-carousel/ImageCarousel.astro`](../../src/components/ui/carousel/image-carousel/ImageCarousel.astro)
  — Renders Image Carousel using `./CarouselControl.astro`,
  `@/components/ui/carousel/common/indicators/carousel-dots/CarouselDots.astro`.
- [`src/components/ui/carousel/image-carousel/ImageCarousel.test.ts`](../../src/components/ui/carousel/image-carousel/ImageCarousel.test.ts)
  — Checks `filters slides and maps controls to enabled slide IDs` and
  `uses passive dots and omits hidden or disabled controls`.
- [`src/components/ui/carousel/image-carousel/ImageCarouselSlide.astro`](../../src/components/ui/carousel/image-carousel/ImageCarouselSlide.astro)
  — Renders Image Carousel Slide using `@/components/ui/Button.astro`,
  `@/components/ui/media/ResponsiveImage.astro`.
- [`src/components/ui/carousel/image-carousel/ImageCarouselSlide.test.ts`](../../src/components/ui/carousel/image-carousel/ImageCarouselSlide.test.ts)
  — Checks `renders image loading, focal crops and enabled copy` and
  `lazy-loads later slides and omits disabled copy options`.
- [`src/components/ui/carousel/image-carousel/imageCarouselRuntime.test.ts`](../../src/components/ui/carousel/image-carousel/imageCarouselRuntime.test.ts)
  — Checks `initializes manual state and disconnects observers` and
  `does not enhance when observer support is unavailable`.
- [`src/components/ui/carousel/image-carousel/imageCarouselRuntime.ts`](../../src/components/ui/carousel/image-carousel/imageCarouselRuntime.ts)
  — Implements `initializeCarousel`, `ImageCarouselElement`.
- [`src/components/ui/media/ImageGallery.astro`](../../src/components/ui/media/ImageGallery.astro)
  — Renders Image Gallery using `./ImageGalleryTiles.astro`,
  `./ImageGalleryLightbox.astro`,
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `./ImageGalleryCard.astro`.
- [`src/components/ui/media/ImageGallery.test.ts`](../../src/components/ui/media/ImageGallery.test.ts)
  — Checks `renders every image as a native link in the tile gallery` and
  `selects the carousel by default above the configured threshold`.
- [`src/components/ui/media/ImageGalleryCard.astro`](../../src/components/ui/media/ImageGalleryCard.astro)
  — Renders Image Gallery Card using `./ResponsiveImage.astro`,
  `@/components/ui/Link.astro`.
- [`src/components/ui/media/ImageGalleryLightbox.astro`](../../src/components/ui/media/ImageGalleryLightbox.astro)
  — Renders Image Gallery Lightbox using
  `@/components/ui/carousel/image-carousel/CarouselControl.astro`,
  `@/components/ui/carousel/card-carousel/CardCarousel.astro`,
  `./ImageGalleryThumbnail.astro`.
- [`src/components/ui/media/ImageGalleryLightbox.test.ts`](../../src/components/ui/media/ImageGalleryLightbox.test.ts)
  — Checks `renders labeled controls and thumbnail choices` and
  `renders the empty lightbox shell without thumbnail choices`.
- [`src/components/ui/media/ImageGalleryThumbnail.astro`](../../src/components/ui/media/ImageGalleryThumbnail.astro)
  — Renders Image Gallery Thumbnail from component props.
- [`src/components/ui/media/ImageGalleryThumbnail.test.ts`](../../src/components/ui/media/ImageGalleryThumbnail.test.ts)
  — Checks `renders an accessible selectable image`.
- [`src/components/ui/media/ImageGalleryTiles.astro`](../../src/components/ui/media/ImageGalleryTiles.astro)
  — Renders Image Gallery Tiles using `./ImageGalleryCard.astro`.
- [`src/components/ui/media/ImageGalleryTiles.test.ts`](../../src/components/ui/media/ImageGalleryTiles.test.ts)
  — Checks `keeps tile order, full-size links and first-image priority` and
  `renders an empty grid without interactive tiles`.
- [`src/components/ui/media/ImageGalleryViewSwitcher.astro`](../../src/components/ui/media/ImageGalleryViewSwitcher.astro)
  — Renders Image Gallery View Switcher from component props.
- [`src/components/ui/media/ImageSkeleton.astro`](../../src/components/ui/media/ImageSkeleton.astro)
  — Renders Image Skeleton.
- [`src/components/ui/media/ImageSkeleton.test.ts`](../../src/components/ui/media/ImageSkeleton.test.ts)
  — Checks `renders a decorative placeholder for lazy images`.
- [`src/components/ui/media/ResponsiveImage.astro`](../../src/components/ui/media/ResponsiveImage.astro)
  — Renders Responsive Image using `./ImageSkeleton.astro`.
- [`src/components/ui/media/ResponsiveImage.test.ts`](../../src/components/ui/media/ResponsiveImage.test.ts)
  — Checks `renders public media with reserved geometry and metadata` and
  `shows a readable error for missing media`.
- [`src/components/ui/media/imageGallery.ts`](../../src/components/ui/media/imageGallery.ts)
  — Exposes `initializeImageGalleries`.
- [`src/components/ui/media/imageGalleryRuntime.test.ts`](../../src/components/ui/media/imageGalleryRuntime.test.ts)
  — Checks `initializeImageGalleries` and
  `preserves native links when the enhancement markup is missing`.
- [`src/components/ui/media/resolveImage.test.ts`](../../src/components/ui/media/resolveImage.test.ts)
  — Checks `maps runtime media URLs to their generated Astro asset paths` and
  `resolves bundled SVG URLs without raster optimization`.
- [`src/components/ui/media/resolveImage.ts`](../../src/components/ui/media/resolveImage.ts)
  — Exposes `getResponsiveWidths`, `getImageMetadata`, `resolveAssetPath`,
  `getVectorImageUrl`.
- [`src/components/ui/media/types.ts`](../../src/components/ui/media/types.ts) —
  Exposes `MediaImage`, `GalleryImage`, `ImageCrop`.
- [`src/components/ui/pagination/Pagination.astro`](../../src/components/ui/pagination/Pagination.astro)
  — Renders Pagination from component props.
- [`src/components/ui/pagination/Pagination.test.ts`](../../src/components/ui/pagination/Pagination.test.ts)
  — Checks `renders accessible links from the supplied route builder` and
  `renders the shortened window for page 6 of 20`.
- [`src/components/ui/pagination/pagination.ts`](../../src/components/ui/pagination/pagination.ts)
  — Exposes `PaginationItem`, `getPaginationItems`.
- [`src/components/ui/social/MaxIcon.astro`](../../src/components/ui/social/MaxIcon.astro)
  — Renders Max Icon from component props.
- [`src/components/ui/social/MaxIcon.test.ts`](../../src/components/ui/social/MaxIcon.test.ts)
  — Checks `renders the shared decorative asset at the requested size`.
- [`src/components/ui/social/SocialLinks.astro`](../../src/components/ui/social/SocialLinks.astro)
  — Renders Social Links using `@/components/ui/Link.astro`.
- [`src/components/ui/social/SocialLinks.test.ts`](../../src/components/ui/social/SocialLinks.test.ts)
  — Checks `renders labelled external links with decorative icons`.
- [`src/components/ui/social/TelegramIcon.astro`](../../src/components/ui/social/TelegramIcon.astro)
  — Renders Telegram Icon from component props.
- [`src/components/ui/social/TelegramIcon.test.ts`](../../src/components/ui/social/TelegramIcon.test.ts)
  — Checks `renders the shared decorative asset at the requested size`.
- [`src/components/ui/social/VkIcon.astro`](../../src/components/ui/social/VkIcon.astro)
  — Renders Vk Icon from component props.
- [`src/components/ui/social/VkIcon.test.ts`](../../src/components/ui/social/VkIcon.test.ts)
  — Checks `renders the shared decorative asset at the requested size`.
