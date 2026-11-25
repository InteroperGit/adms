# Testing

## Scope and placement

Test changed behavior and its affected callers, failure paths and trust
boundaries. Use the narrowest check that covers the change while iterating, then
the final gates in [verification](verification.md) when required. Prefer
observable outcomes over assertions mirroring implementation. Trivial reversible
documentation/style changes need appropriate static checks, not new tests for
the sake of coverage.

## Selecting checks

Choose checks by the behavior changed:

- Pure logic or validation: run its colocated tests with `pnpm test:unit` or a
  direct Vitest path during iteration; include type and content checks when
  their contracts are affected.
- Components: run matching component tests with `pnpm test:components` or a
  direct Vitest path; include `pnpm check` for Astro markup and types.
- Cross-module composition: run the affected integration spec with
  `pnpm test:integration` or a direct path.
- Browser behavior: run the affected spec in the affected browser project. Check
  other projects when the behavior is shared across engines or responsive
  implementations.
- Build output, generated routes, media or metadata: run `pnpm build` before
  `pnpm verify:quality` and the relevant browser checks.

During implementation, do not run a complete suite merely because a focused test
passed. Batch related focused scenarios in one invocation. After a failure,
first reproduce it with the smallest affected test or browser spec. For example,
if a carousel assertion fails only in Firefox, run
`pnpm exec playwright test tests/e2e/media/carousel.spec.ts --project=firefox`;
then run that spec in other configured projects if the fix changes shared
behavior. Do not repeat the entire browser matrix to diagnose a browser-specific
failure.

Run the full local verification sequence and browser matrix for final acceptance
when the user requests full verification, the task requires it, or a change
spans shared contracts, broad rendering behavior or multiple test domains.
Focused passes do not replace that acceptance. In CI, preserve all configured
gates. A change to shared browser setup, fixtures or cross-browser behavior
requires the full configured browser matrix.

Reuse a passing result only while its inputs remain unchanged: rerun a check if
later edits touch its source, test, fixture, configuration or generated output.
An unrelated documentation-only edit does not invalidate application evidence.

- Pure logic: tests beside source; run the affected test files.
- Every Astro component and application TypeScript source module has a colocated
  unit-test file in the same directory. For camelCase TypeScript modules, name
  it `<source-basename>.test.ts`; for PascalCase Astro components, retain the
  component basename in `<Component>.test.ts`. Add or update that test with the
  source change and keep assertions synchronized with its public behavior and
  failure cases. This rule excludes test files, declaration files and generated
  files.
- Components: matching-basename colocated tests; run the affected test files.
  `pnpm verify:component-tests` prevents tests returning to `tests/components`.
- Integration: `tests/integration/`, for composition and cross-module contracts.
- Browser: `tests/e2e/`, excluded from Vitest, for actual user interactions.

Use minimal valid synthetic fixtures under `tests/fixtures/content/`, never
production content or personal data. Cover invalid/empty/boundary values,
missing optional fields, publication restrictions and failed dependencies. Keep
schema tests separate from claims about factual approval or delivery.

## Types and coverage

`pnpm test:types` compiles fixtures in `tests/fixtures/content/type-contracts/`
with `tsconfig.type-contracts.json`; it does not execute them. Keep strict and
unused checks, source aliases and synthetic config resolution independent of
runtime data or generated declarations. Add matching fixtures with type modules
and barrel exports. Positive cases use `satisfies`; negatives use explained
`@ts-expect-error` immediately before the expected diagnostic. Do not cast
negative cases or suppress them with `@ts-ignore`.

Check domain/schema output compatibility in both directions, including surplus
and optional keys. Account for normalization/defaults: schema inputs may differ
from output. Use existing contract assertion helpers; preserve barrel parity.
Never filter diagnostics or weaken strictness to accept a negative case.

Run `pnpm test:coverage`, then `pnpm verify:coverage`. Minimum line coverage:
logic 90%, client state 85%, components 70%, overall 80%. Include every
colocated Astro renderer and its static branches; mapped server-render coverage
does not measure CSS or browser interactions. HTML/LCOV/JSON output lives in
ignored `coverage/`. Do not skip assertions or exclude difficult branches to
pass a threshold.

## Browser isolation and diagnosis

Use the shared `tests/e2e/fixtures.ts` imports for every spec. Preserve external
HTTP(S) blocking and explicit local mocks. Playwright owns an isolated
production fixture build/preview on port 4327 and its shutdown; keep the port
free and `reuseExistingServer` disabled. Fixture overrides must never read or
rewrite runtime content. Test configuration is authoritative for browsers, ports
and artifacts; do not duplicate scenario counts in documentation.

Install browsers with `pnpm exec playwright install --with-deps`. Run
`pnpm test:e2e` for the full matrix, or pass a spec and `--project=<browser>`
for diagnosis. Use `--repeat-each=2` for order/state failures. Inspect retained
screenshots and traces under `output/playwright/results/` and the report under
`output/playwright/report/` with Playwright's `show-trace` / `show-report`. Do
not use longer timeouts, skipped tests or retries to conceal a defect.

Check keyboard/focus, responsive themes, no-JavaScript behavior, navigation and
history, media/network fallbacks, input preservation, retries and publication
boundaries as affected. Wait for bounded meaningful state rather than sleeps or
unrelated network idle. Stub external delivery; real submissions require
explicit authorization and separate receipt evidence.

Private visual fixtures are for isolated acceptance builds only. Never deploy
acceptance routes, test origins or synthetic approvals; keep them noindex and
out of sitemaps. Check actual emitted assets, not only schema validity.

## Evidence limits

Run generated HTML quality checks after build for semantics, metadata, headings,
links, IDs and media geometry/loading. DOM tests and screenshot captures do not
prove screen-reader speech, physical touch, native 200% zoom, actual delivery,
external availability or field performance. Perform the applicable manual checks
in [design](design.md). Report which browsers, fixtures and conditions were
tested; a focused pass does not establish a passing full matrix. Reuse evidence
only until a relevant change invalidates it.
