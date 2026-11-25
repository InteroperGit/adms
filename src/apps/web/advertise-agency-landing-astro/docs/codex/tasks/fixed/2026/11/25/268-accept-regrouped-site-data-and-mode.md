# 268 - Accept regrouped site data and operating mode

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

**Status:** closed at user request; outstanding checks and acceptance gaps are recorded below. Depends on 264-267.

## Scope

- Perform the final field-level migration audit, template/fixture audit, mode matrix, integration/form checks, and baseline comparison.
- Verify runtime, empty templates, isolated fixtures, publication, approvals, indexing, navigation, fallbacks, and delivery restrictions.
- Preserve all repository quality, accessibility, content-boundary, and browser requirements; do not deploy or submit real inquiries.

## Execution

- [ ] Reconcile every execution and acceptance item from 264-267 and inspect the complete diff.
- [ ] Run affected content tests, `pnpm test:content-catalog`, `pnpm test:publication-policy`, and every final gate in `docs/codex/rules/verification.md`.
- [ ] Exercise setup/live and enabled/disabled provider/form combinations with isolated fixtures and intercepted network.
- [ ] Confirm no obsolete path, accidental runtime fixture, lost approval, changed indexing rule, or real delivery request.
- [ ] Record exact commands, browser matrix, results, evidence limits, and handoff.

## Acceptance

- [ ] Tasks 264-267 are accepted with all required checks passing or explicitly recorded as unrelated pre-existing failures.
- [ ] Migration preservation and setup/live behavior are demonstrated without deployment, real delivery, or invented approvals.

## Handoff

- Planned routing above; actual model, commands, results, and residual risks are recorded before archival.
- Initial audit: task 267 records unchecked implementation and acceptance items,
  an interrupted browser matrix, and unverified external receiver enforcement.
  Task 269 records existing verification failures. These require reconciliation
  before acceptance; no final gates have been run in this session.
- Implemented the schema alignment: `site.integrations.yandexMap` and
  `site.integrations.yandexReviews` now mirror `settings/integrations.json`;
  the site loader, contacts/reviews sections, type contract, and tests use the
  nested structure. Stale image `sizes` assertions and regrouped fixtures were
  corrected in affected tests.
- Focused checks passed: 19 tests, `pnpm test:types`, and `pnpm check` (zero
  diagnostics; five pre-existing hints).
- Final `pnpm test`: 177 files passed, 1019 tests passed, one pre-existing
  `Footer.test.ts` failure for an empty visible-services navigation entry.
  `format:check` still reports the recorded 57-file baseline; lint retains
  baseline script errors. Build remains blocked by the missing generated
  `src/assets/generated/media/articles/projects/1/outdoor1.jpg` asset, and
  coverage/quality gates cannot consume reports after those failures.

- 2026-11-25 continuation: split physical site JSON schemas and runtime
  `siteConfigSchema`; moved contact values under `site.contacts` and home section
  content to `homeContent`. The wider schema audit remains incomplete.
- `pnpm test` passed 178 files / 1020 tests after fixing stale Footer assertions.
  `pnpm check`, `test:types`, `verify:boundaries`, `verify:content`,
  `verify:component-tests`, `test:content-catalog`, `test:content-blocks`,
  `test:publication-policy`, `build`, and `verify:quality` passed.
- `format:check` failed on 58 files (including two changed tests); `lint` failed
  on five existing errors in migration/catalog scripts. `test:coverage` failed
  before the Footer test correction; no coverage report was produced and
  `verify:coverage` failed. Coverage needs a fresh run.
- `test:e2e`: 441 passed, 6 setup-mode cases skipped, 3 failures in the existing
  header/action-rail scroll scenario across Chromium, Firefox and WebKit.
  Setup/live provider and form matrix, task 267 reconciliation, external receiver
  enforcement, complete migration audit, and final diff review remain open.
