# 265 - Regroup templates, fixtures, manifests, and provisioning

- **Executor:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** fixed. Depends on 264; execute before 266.

## Scope

- Mirror the accepted 264 responsibility layout in `data/templates/site` without copying customer content or approvals.
- Update `data/templates/manifest.json`, template README/schema, starter initialization, CI content preparation, content aliases, boundary checks, catalog tests, and generated output paths.
- Move and adapt synthetic fixtures under `tests/fixtures/content/site` and every fixture/type-contract import that depends on the old layout.
- Update E2E provisioning and overrides so isolated builds use the new paths and never fall back to runtime content.
- Preserve camelCase JSON contracts, empty-site behavior, article/media roots, and the manifest file count and domain uniqueness rules.

## Execution

- [x] Compare template and fixture field values against 264's map and reject unmapped or duplicated fields.
- [x] Implement templates, manifest, provisioning, aliases, boundary tooling, fixtures, and catalog tests together.
- [x] Verify clean template initialization, isolated synthetic fixture builds, repeat execution, and obsolete-path absence.
- [x] Run `pnpm test:content-catalog`, `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check`, and `pnpm test:types`.
- [x] Record handoff and link 264 evidence.

## Acceptance

- [x] Empty-site templates and synthetic fixtures build successfully using only the new paths.
- [x] Manifest, provisioning, aliases, and boundary checks agree on the same complete file set.
- [x] No runtime/customer data is copied into templates or versioned fixtures.

## Handoff

- Planned routing above; executed by the primary agent with Luna routing.
- Focused checks passed: `pnpm.cmd test:content-catalog`, `pnpm.cmd verify:boundaries`,
  `pnpm.cmd verify:content`, `pnpm.cmd check`, `pnpm.cmd test:types`,
  `pnpm.cmd verify:component-tests`, `pnpm.cmd lint`.
- `pnpm.cmd format:check` still reports three pre-existing unmodified scripts:
  `scripts/migrateSiteData.mjs`, `scripts/testPublicationPolicy.mjs`, and
  `scripts/verifyExternalAssets.mjs`.
- Full Vitest and coverage runs were attempted; they retain unrelated existing
  UI fixture failures and concurrent coverage `ENOENT` in `coverage/.tmp`.
