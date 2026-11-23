# 253 - Responsive images in home sections

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status - fixed. Started and completed 2026-11-23.

Parent: [251 - Responsive images master](../../../../todo/251-responsive-images-master.md).

## Scope

- Use the shared responsive image pipeline in `IntroductionPhoto`,
  `PricingExample`, `PhotoGrid` and `ImageCarouselSlide`.
- Preserve responsive framing, focal points, captions, lazy loading and
  first-viewport loading priority.
- Resolve runtime media from `data/content/media/site/` through
  `pnpm prepare:images`; do not copy or move runtime files into `public/`.
- Resolve `/media/site/...` through the shared image resolver in dev and build.

## Execution

- [x] Move this task from `backlog` to `todo` and update `.codex/TASKS.md`.
- [x] Read workflow, code style, architecture, content, design, testing and
  verification rules; apply `astro-best-practices` and `ponytail`.
- [x] Inspect the named renderers, callers, tests and shared resolver.
- [x] Route the four renderers through `ResponsiveImage` and preserve their
  layouts, crops, focal points, sizes and loading priorities.
- [x] Add focused assertions for optimized candidates, failure fallback,
  focal points and loading behavior.
- [x] Run focused component tests, `pnpm check:style`, `pnpm check`,
  `pnpm test:types` and `pnpm format:check`.
- [x] Run image staging, production build, built quality checks and responsive
  browser scenarios.
- [x] Fix E2E regressions and pass the full three-browser suite.
- [x] Preserve image-carousel animation selectors through the shared renderer.
- [x] Review the complete diff and record checks, outcomes and limitations.

## Acceptance

- [x] Home section images use shared optimized responsive rendering, including
  runtime media served from the generated staging path.
- [x] Intro LCP media is eager/high priority; below-fold section images remain
  lazy, with stable geometry, authored alternatives and focal points.
- [x] Carousel crops, captions, keyboard behavior and failure fallback remain
  usable across configured breakpoints.
- [x] Required focused and final checks pass; review findings are addressed.
- [x] The task handoff records tested routes, viewports, checks and limitations.

## Handoff

The four home-section renderers now use `ResponsiveImage`. `pnpm prepare:images`
staged 22 runtime media files, and the production build generated 39 routes and
optimized image candidates. The generated homepage markup uses responsive
`/_astro/` candidates and sizes for the Introduction image, with eager loading
and high fetch priority. Component tests cover shared resolver output, failure
fallback, focal points, crop, sizes and loading behavior.

Verification passed:

- Focused component tests: 27/27 across six suites.
- Full Vitest: 176 files, 999/999 tests; coverage thresholds passed (93.14%
  overall line coverage).
- `pnpm check:style`, `pnpm check` (463 files, no diagnostics),
  `pnpm test:types`, `pnpm verify:component-tests`, `pnpm verify:boundaries`,
  `pnpm verify:content`, `pnpm format:check`, `pnpm lint`,
  `pnpm verify:coverage`, `pnpm build` and `pnpm verify:quality` passed.
- `pnpm test:e2e`: 426/426 scenarios passed across Chromium, Firefox and
  WebKit (12.8 minutes). Offers coverage now matches the eight enabled fixture
  slides, failed-artwork checks consistently remove responsive sources, and
  responsive artwork/large-text scenarios resize one page instead of reloading
  at each viewport. Pricing viewport checks and navigation interactions run as
  separate tests; keyboard focus checks move the pointer outside the card
  before asserting its unfocused appearance. The image-carousel CSS targets
  the shared image class without repeating the slide selector; a browser check
  confirms inactive artwork zooms and active artwork settles in all engines.
- After the selector fix, `pnpm build` regenerated 39 routes, `pnpm
  verify:quality`, `pnpm check` (463 files, no diagnostics), `pnpm check:style`,
  `pnpm format:check` and `pnpm lint` passed. Focused image-carousel component
  tests passed 6/6; the new animation scenario passed 3/3 browsers.
- Prior verification remains valid for the implementation files; the final
  E2E run and focused checks cover the changed browser specs. No commit was
  created, as requested.
