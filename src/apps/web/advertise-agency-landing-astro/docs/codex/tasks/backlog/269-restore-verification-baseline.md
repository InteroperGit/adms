# 269 - Restore the verification baseline after site data regrouping

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Status:** backlog. Discovered during task 266; coordinate with task 172.

## Scope

- Diagnose and fix verification failures unrelated to the operating-mode
  contract, preserving existing behavior and meaningful assertions.
- Reconcile tests and fixtures with the site data regrouping in tasks 264/265
  and with the image `sizes` decision recorded in task 261.
- Diagnose the mobile header and action rail scroll failure without obscuring
  or duplicating the remaining work in task 172.
- Restore formatting, lint, unit, coverage and browser verification; do not
  weaken thresholds or assertions to make checks pass.

## Execution

- [ ] Read applicable rules and the evidence in tasks 172, 261, 264, 265 and 266.
- [ ] Reproduce and classify the failures on the current tree before editing.
- [ ] Fix stale regrouped fixtures and image assertions, and diagnose the
      header/action rail behavior with focused checks.
- [ ] Correct unrelated formatting and lint failures, then run affected tests
      and the required verification gates.
- [ ] Review the diff and record commands, results and residual risks.

## Acceptance

- [ ] Formatting and lint checks pass without weakening project rules.
- [ ] Full tests and coverage pass with fixtures and assertions matching the
      current content and image contracts.
- [ ] The mobile header/action rail scroll scenario passes in all configured
      browsers, or a separately documented root cause is resolved in task 172.
- [ ] The full browser matrix and required build and quality gates pass.

## Handoff

- During task 266, `pnpm test` reported 12 failures in 11 files. Observed
  examples include `src/validation/about.test.ts` and
  `src/components/sections/contacts/ContactsMap.test.ts` using pre-regrouped
  fixture shapes, plus image component tests expecting `sizes` on plain images.
  The task-266 service visibility assertion was subsequently fixed there.
- Other observed failing files: `ServiceVisual.test.ts`, `ServiceCard.test.ts`,
  `CatalogCard.test.ts`, `PricingExample.test.ts`, `ImageGallery.test.ts`,
  `ImageGalleryTiles.test.ts`, `ImageCarouselSlide.test.ts`, and
  `Footer.test.ts`. Re-run the suite to identify each current assertion and
  distinguish inherited failures from subsequent changes.
- `pnpm test:coverage` reported 15 failures; `pnpm verify:coverage` could not
  find a generated report. Reproduce independently to separate load-sensitive
  failures from the shared test baseline.
- `pnpm lint` reported five errors in `scripts/migrateSiteData.mjs` and
  `scripts/testContentCatalog.mjs`. After formatting task-266 changes,
  `pnpm format:check` still reported 57 unrelated files.
- Full `pnpm test:e2e` passed 441/444; the mobile header/action rail scroll
  scenario failed in Chromium, Firefox and WebKit. A focused Chromium retry
  reproduced the action-rail attribute failure. See task 172 and the evidence
  in task 256 before making changes.
- Source evidence: [task 266](../fixed/2026/11/25/266-centralize-site-mode.md),
  [task 172](../fixed/2026/11/16/172-action-rail-visibility-and-chat.md),
  [task 261](../fixed/2026/11/24/261-review-responsive-image-sizes.md),
  [task 256](../fixed/2026/11/24/256-responsive-shell-and-external-images.md),
  [task 264](../fixed/2026/11/25/264-regroup-site-data.md), and
  [task 265](../fixed/2026/11/25/265-regroup-site-templates-and-fixtures.md).
