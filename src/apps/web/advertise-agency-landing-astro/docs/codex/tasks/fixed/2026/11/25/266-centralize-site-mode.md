# 266 - Centralize site operating mode

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** fixed. Dependencies 264 and 265 completed; execute before 267.

## Scope

- Add a validated `setup` or `live` mode to the regrouped site settings with an explicit migration default and generic template value.
- Replace per-content demo switches with one server-side policy while preserving record-level demo status, approvals, evidence, media rights, notices, and publication gates.
- Update types, schemas, loaders, templates, fixtures, publication policies, page consumers, sitemap/indexing logic, and tests together.
- Preserve indexing and sitemap behavior; mode changes must not mutate authored data or manufacture approval.

## Execution

- [x] Map every old demo flag to the new mode policy and define setup/live behavior before editing.
- [x] Implement the mode contract without cyclic imports and update all affected runtime/template/fixture consumers.
- [x] Test missing/invalid mode, both modes, mixed migration inputs, publication, approvals, and indexing.
- [x] Run focused policy tests, `pnpm verify:content`, `pnpm test:types`, and `pnpm check`.
- [x] Record handoff and link 264/265 evidence.

## Acceptance

- [x] One validated site setting controls prior preview switches; stale per-content mode controls are absent.
- [x] Setup and live preserve their specified restrictions and record-level metadata.
- [x] Existing indexing decisions remain unchanged and are covered by tests.

## Handoff

- Planned routing above; actual model, commands, results, and residual risks are recorded before archival.
- Dependency evidence: [264](264-regroup-site-data.md) and
  [265](265-regroup-site-templates-and-fixtures.md).
- At the user's direction, unrelated verification failures are tracked in
  [269](../../../../backlog/269-restore-verification-baseline.md).
- Work performed by the primary Codex agent (GPT-6; exact model ID and effort
  are not exposed); no delegation. Applied `ponytail` and
  `astro-best-practices`.
- Initial audit: services preview affects card visibility, article status,
  validation and sitemap; FAQ affects visibility and notice; introduction
  affects photo visibility; pricing selects demo examples and image checks;
  production affects agency copy and validation; ordering process has a
  stored flag without a runtime consumer. The site loader imports services,
  so a mode loader must not import the composed site loader.
- Implemented a shared `SiteMode`, strict `setup`/`live` setting (missing
  settings default to `live`), `setup` template, and mode-aware publication
  policies and consumers. Removed the legacy switches from runtime inputs,
  templates, fixtures and domain contracts. Record-level demo classification
  and approval gates remain independent. Integration controls remain task 267.
- The ignored local runtime settings explicitly select `live`; its six legacy
  switches were removed as a one-time migration. Missing mode also defaults to
  `live`, while new generic templates select `setup`.
- Focused policy/schema tests passed (71 tests), followed by 27 targeted tests;
  `pnpm test:types`, `pnpm check`, `pnpm verify:content`,
  `pnpm verify:boundaries`, `pnpm test:publication-policy`,
  `pnpm test:content-catalog`, `pnpm test:content-blocks`, `pnpm build`,
  `pnpm verify:quality`, and `pnpm verify:component-tests` passed.
- After final type export and fixture edits, 34 focused mode and policy tests,
  `pnpm test:types`, and `git diff --check` passed again.
- Full `pnpm test` failed: 12 tests in 11 files, including outdated image
  `sizes` expectations and fixtures not adapted to 264/265. `pnpm lint` failed
  on five existing issues in `scripts/migrateSiteData.mjs` and
  `scripts/testContentCatalog.mjs`. `pnpm format:check` reported existing
  formatting issues in unrelated files; changed files were formatted. Coverage
  failed with 15 failures, so `verify:coverage` had no report to read. E2E
  needed its stale site alias corrected and a coherent live pricing fixture;
  15 focused Chromium scenarios passed. Full E2E: 441 passed, three failed
  on the mobile header/action rail scroll test (one per browser); a focused
  Chromium retry reproduced the action-rail attribute failure. The user
  directed unrelated failures into task 269; these full gates remain failing.
