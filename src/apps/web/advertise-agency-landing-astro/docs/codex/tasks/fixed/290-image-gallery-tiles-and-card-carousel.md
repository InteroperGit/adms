# 290 - ImageGallery tiles and CardCarousel

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed.

## Scope

- Add tiles and CardCarousel views to ImageGallery.
- Select the initial desktop/tablet view by image count; keep mobile stacked tiles.
- Share one lightbox-aware image card between tiles and CardCarousel.
- Add accessible top-left view switch buttons.

## Execution

- [x] Add and validate the image gallery carousel threshold setting.
- [x] Extract the shared image card and compose both layouts.
- [x] Add view switching and preserve mobile behavior.
- [x] Add focused component and runtime coverage.
- [x] Run required verification and record the handoff.
- [ ] Add browser coverage for touch and responsive layout behavior.

## Acceptance

- [x] Six images default to tiles and seven default to CardCarousel.
- [x] Tablet and desktop can switch views with accessible icon buttons.
- [x] Mobile keeps the existing stacked tile view and hides the switcher.
- [x] Both views open the existing lightbox and preserve native links.
- [x] CardCarousel arrows, drag and keyboard behavior remain available.

## Handoff

- Implemented and verified; task is fixed.
- Verification: 23 focused CardCarousel/ImageGallery tests, 13 lightbox runtime tests, and `pnpm check` (`astro check`, 0 errors/warnings).
- Browser automation coverage is still pending.
