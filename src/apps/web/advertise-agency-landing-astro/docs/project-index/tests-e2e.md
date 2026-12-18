# `tests/e2e/`

[Back to the project file index](project-index.md)

- [`tests/e2e/articleReveal.spec.ts`](../../tests/e2e/articleReveal.spec.ts) —
  Checks `shows the article copy` and `shows initial text before scrolling`.
- [`tests/e2e/businessSolutions.spec.ts`](../../tests/e2e/businessSolutions.spec.ts)
  — Checks `business solutions carousel fits and previews cards` and
  `business solution cards fit tablet and desktop viewports`.
- [`tests/e2e/catalogCards.spec.ts`](../../tests/e2e/catalogCards.spec.ts) —
  Checks `article catalog reaches the last card on mobile`.
- [`tests/e2e/content/breadcrumbs.spec.ts`](../../tests/e2e/content/breadcrumbs.spec.ts)
  — Checks `catalog breadcrumbs precede headings and adapt to narrow screens`
  and `breadcrumb links return to the home page`.
- [`tests/e2e/content/catalog.spec.ts`](../../tests/e2e/content/catalog.spec.ts)
  — Checks `catalog search, filter, pagination and history share URL state` and
  `search and category filters show matching fixture projects`.
- [`tests/e2e/content/catalogPagination.spec.ts`](../../tests/e2e/content/catalogPagination.spec.ts)
  — Checks `pagination links navigate, reload and select the current page` and
  `pagination boundaries expose disabled direction controls`.
- [`tests/e2e/content/catalogTitles.spec.ts`](../../tests/e2e/content/catalogTitles.spec.ts)
  — Checks `project and service catalog headings share their typography`.
- [`tests/e2e/content/contentMedia.spec.ts`](../../tests/e2e/content/contentMedia.spec.ts)
  — Checks `chart switches between canvas and mobile bars on resize` and
  `chart data table remains available when runtime loading fails`.
- [`tests/e2e/content/contentTable.spec.ts`](../../tests/e2e/content/contentTable.spec.ts)
  — Checks `scrolls wide tables at each viewport width`.
- [`tests/e2e/content/download.spec.ts`](../../tests/e2e/content/download.spec.ts)
  — Tests download.
- [`tests/e2e/fixtures.ts`](../../tests/e2e/fixtures.ts) — Exposes
  `blockExternalRequests`, `test`, `expect`.
- [`tests/e2e/footer.spec.ts`](../../tests/e2e/footer.spec.ts) — Checks
  `footer navigation can be opened natively`.
- [`tests/e2e/inquiry/inquiryDelivery.spec.ts`](../../tests/e2e/inquiry/inquiryDelivery.spec.ts)
  — Checks `inquiry retries errors and resets after receipt` and
  `unavailable delivery stays disabled and explains fallback`.
- [`tests/e2e/inquiry/inquiryValidation.spec.ts`](../../tests/e2e/inquiry/inquiryValidation.spec.ts)
  — Checks `empty inquiry focuses the first required field without sending` and
  `advertising types count against the description limit`.
- [`tests/e2e/inquiry/ledLetters.spec.ts`](../../tests/e2e/inquiry/ledLetters.spec.ts)
  — Checks `service lettering guidance stacks before the form on tablet widths`
  and `phone contact needs only name, phone and consent`.
- [`tests/e2e/inquiry/setupMode.spec.ts`](../../tests/e2e/inquiry/setupMode.spec.ts)
  — Checks `development keeps providers local and preserves inquiry input` and
  `development provides fallbacks without JavaScript`.
- [`tests/e2e/media/carousel.spec.ts`](../../tests/e2e/media/carousel.spec.ts) —
  Checks `renders slides once and shows the first without JS` and
  `keeps CTA usable after artwork fails without JavaScript`.
- [`tests/e2e/media/gallery.spec.ts`](../../tests/e2e/media/gallery.spec.ts) —
  Checks `image taps do not open the lightbox or navigate` and
  `large gallery shows only tiles on mobile`.
- [`tests/e2e/media/offersBackground.spec.ts`](../../tests/e2e/media/offersBackground.spec.ts)
  — Checks `offer surfaces follow the default section background`.
- [`tests/e2e/media/shellExternalMedia.spec.ts`](../../tests/e2e/media/shellExternalMedia.spec.ts)
  — Checks `keeps local shell fallbacks available`.
- [`tests/e2e/navigation/callbackDialog.spec.ts`](../../tests/e2e/navigation/callbackDialog.spec.ts)
  — Checks `mobile contact opener presents a full-width sheet`.
- [`tests/e2e/navigation/contactMenu.spec.ts`](../../tests/e2e/navigation/contactMenu.spec.ts)
  — Checks `desktop contacts preserve choices and control alignment`.
- [`tests/e2e/navigation/headerSettings.spec.ts`](../../tests/e2e/navigation/headerSettings.spec.ts)
  — Checks `mobile header hides down and returns up while scrolling` and
  `tablet and desktop headers stay in document flow`.
- [`tests/e2e/navigation/mobileDrawer.spec.ts`](../../tests/e2e/navigation/mobileDrawer.spec.ts)
  — Checks `mobile drawer opens below header and returns focus on Escape` and
  `mobile opener toggles the drawer and desktop resize closes it`.
- [`tests/e2e/network.spec.ts`](../../tests/e2e/network.spec.ts) — Checks
  `external requests fail while the document remains available`.
- [`tests/e2e/noJavascript.spec.ts`](../../tests/e2e/noJavascript.spec.ts) —
  Checks `carousel keeps its first card visible without controls` and
  `catalog links navigate to projects without JavaScript`.
- [`tests/e2e/orderingProcess.spec.ts`](../../tests/e2e/orderingProcess.spec.ts)
  — Checks `ordering steps scroll in one accessible horizontal carousel` and
  `ordering steps remain natively scrollable without JavaScript`.
- [`tests/e2e/preferences/preferences.spec.ts`](../../tests/e2e/preferences/preferences.spec.ts)
  — Checks `accepted cookie consent persists across reload and navigation` and
  `declined cookie consent persists across reload and navigation`.
- [`tests/e2e/pricingExamples.spec.ts`](../../tests/e2e/pricingExamples.spec.ts)
  — Checks `hovered pricing card stays inside the carousel` and
  `pricing carousel supports keyboard navigation`.
- [`tests/e2e/productionAndGuarantees.spec.ts`](../../tests/e2e/productionAndGuarantees.spec.ts)
  — Checks `guidance cards use a carousel at every screen size` and
  `outer carousel cards leave room for their keyboard outline`.
- [`tests/e2e/projectPublication.spec.ts`](../../tests/e2e/projectPublication.spec.ts)
  — Checks `keeps published projects visible in both site modes` and
  `shows draft projects only in development mode`.
- [`tests/e2e/responsive.spec.ts`](../../tests/e2e/responsive.spec.ts) — Checks
  `fractional viewport widths partition modes and apply CSS` and
  `homepage keeps configured surfaces and shared action spacing`.
- [`tests/e2e/reviewCard.spec.ts`](../../tests/e2e/reviewCard.spec.ts) — Checks
  `keeps review attribution when its external portrait is blocked`.
- [`tests/e2e/services.spec.ts`](../../tests/e2e/services.spec.ts) — Checks
  `introduction cards keep their composition and readable content` and
  `hovered service cards remain visible above the grid`.
- [`tests/e2e/support/activeTheme.ts`](../../tests/e2e/support/activeTheme.ts) —
  Exposes `activeThemeName`, `activePalette`.
- [`tests/e2e/support/inquiry.ts`](../../tests/e2e/support/inquiry.ts) — Exposes
  `fillInquiry`, `setMainInquiryEnabled`.
- [`tests/e2e/support/themeStyles.ts`](../../tests/e2e/support/themeStyles.ts) —
  Exposes `SiteTheme`, `expectThemeStyles`, `expectDocumentFocus`.
- [`tests/e2e/support/themeTypography.ts`](../../tests/e2e/support/themeTypography.ts)
  — Exposes `expectNoTypographyUtilityConflicts`.
- [`tests/e2e/tableOfContents.spec.ts`](../../tests/e2e/tableOfContents.spec.ts)
  — Checks `opens the matching section with keyboard-sized links` and
  `Enter on the contents link reveals the pending heading`.
- [`tests/e2e/themes/classic/palette.ts`](../../tests/e2e/themes/classic/palette.ts)
  — Exposes `palettes`, `brand`.
- [`tests/e2e/themes/classic/typography.spec.ts`](../../tests/e2e/themes/classic/typography.spec.ts)
  — Checks `Classic exposes shared roles with its own styles`.
- [`tests/e2e/themes/navigationTypography.spec.ts`](../../tests/e2e/themes/navigationTypography.spec.ts)
  — Tests navigation Typography.
- [`tests/e2e/themes/terra/colors.spec.ts`](../../tests/e2e/themes/terra/colors.spec.ts)
  — Tests colors.
- [`tests/e2e/themes/terra/palette.ts`](../../tests/e2e/themes/terra/palette.ts)
  — Exposes `palettes`, `brand`.
- [`tests/e2e/themes/terra/typography.spec.ts`](../../tests/e2e/themes/terra/typography.spec.ts)
  — Checks `fallback stacks remain usable when font files fail` and
  `local fonts render required glyphs`.
- [`tests/e2e/viewportSizes.ts`](../../tests/e2e/viewportSizes.ts) — Exposes
  `viewportWidths`, `viewportHeights`.
