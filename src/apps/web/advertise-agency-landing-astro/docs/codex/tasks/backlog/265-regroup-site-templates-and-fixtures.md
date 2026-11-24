# 265 - Regroup templates, fixtures, manifests, and provisioning

- **Executor:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** backlog. Depends on 264; execute before 266.

## Scope

- Mirror the accepted 264 responsibility layout in `data/templates/site` without copying customer content or approvals.
- Update `data/templates/manifest.json`, template README/schema, starter initialization, CI content preparation, content aliases, boundary checks, catalog tests, and generated output paths.
- Move and adapt synthetic fixtures under `tests/fixtures/content/site` and every fixture/type-contract import that depends on the old layout.
- Update E2E provisioning and overrides so isolated builds use the new paths and never fall back to runtime content.
- Preserve camelCase JSON contracts, empty-site behavior, article/media roots, and the manifest file count and domain uniqueness rules.

## Execution

- [ ] Compare template and fixture field values against 264’s map and reject unmapped or duplicated fields.
- [ ] Implement templates, manifest, provisioning, aliases, boundary tooling, fixtures, and catalog tests together.
- [ ] Verify clean template initialization, isolated synthetic fixture builds, repeat execution, and obsolete-path absence.
- [ ] Run `pnpm test:content-catalog`, `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check`, and `pnpm test:types`.
- [ ] Record handoff and link 264 evidence.

## Acceptance

- [ ] Empty-site templates and synthetic fixtures build successfully using only the new paths.
- [ ] Manifest, provisioning, aliases, and boundary checks agree on the same complete file set.
- [ ] No runtime/customer data is copied into templates or versioned fixtures.

## Handoff

- Planned routing above; actual commands, results, and residual risks are recorded before archival.
