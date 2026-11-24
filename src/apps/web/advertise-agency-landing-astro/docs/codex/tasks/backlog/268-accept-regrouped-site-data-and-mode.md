# 268 - Accept regrouped site data and operating mode

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

**Status:** backlog. Depends on 264-267.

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
