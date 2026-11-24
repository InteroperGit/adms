# 266 - Centralize site operating mode

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** backlog. Depends on 264 and 265; execute before 267.

## Scope

- Add a validated `setup` or `live` mode to the regrouped site settings with an explicit migration default and generic template value.
- Replace per-content demo switches with one server-side policy while preserving record-level demo status, approvals, evidence, media rights, notices, and publication gates.
- Update types, schemas, loaders, templates, fixtures, publication policies, page consumers, sitemap/indexing logic, and tests together.
- Preserve indexing and sitemap behavior; mode changes must not mutate authored data or manufacture approval.

## Execution

- [ ] Map every old demo flag to the new mode policy and define setup/live behavior before editing.
- [ ] Implement the mode contract without cyclic imports and update all affected runtime/template/fixture consumers.
- [ ] Test missing/invalid mode, both modes, mixed migration inputs, publication, approvals, and indexing.
- [ ] Run focused policy tests, `pnpm verify:content`, `pnpm test:types`, and `pnpm check`.
- [ ] Record handoff and link 264/265 evidence.

## Acceptance

- [ ] One validated site setting controls prior preview switches; stale per-content mode controls are absent.
- [ ] Setup and live preserve their specified restrictions and record-level metadata.
- [ ] Existing indexing decisions remain unchanged and are covered by tests.

## Handoff

- Planned routing above; actual model, commands, results, and residual risks are recorded before archival.
