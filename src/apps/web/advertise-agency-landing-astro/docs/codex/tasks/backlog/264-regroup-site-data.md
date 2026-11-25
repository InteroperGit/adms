# 264 - Define and implement site data responsibility layout

- **Executor:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** fixed. Completed 2026-11-25.

## Scope

- Define the authoritative destination for every field in the 21 runtime JSON files under `data/content/data/site`.
- Regroup runtime data into `data/`, `content/`, and `settings/` exactly as the approved map requires, including split files for services, about, order inquiry, site settings, and Yandex settings.
- Preserve values, ordering, IDs, references, approvals, provenance, disabled records, and publication semantics; unknown fields must be reported and retained until explicitly mapped.
- Update domain types, strict validators, content loaders, source-aware diagnostics, imports, aliases, and all direct consumers for the new paths.
- Keep article and media roots unchanged and keep runtime content outside Git.
- Provide an idempotent guarded migration or a dry-run and rollback procedure that refuses destination conflicts and never overwrites newer files.

## Execution

- [x] Inventory every field, importer, consumer, validator, script, E2E override, and fixture for all 21 source files.
- [x] Record the field-level source-to-destination map and approval relationships in this task.
- [x] Implement runtime moves/splits, types, schemas, loaders, consumers, and diagnostics together.
- [x] Add migration comparison, conflict detection, repeat-run, and rollback evidence.
- [x] Run focused loader/validator tests, `pnpm test:types`, `pnpm check`, and `pnpm verify:content`.
- [x] Record handoff and leave templates/provisioning changes for 265.

## Acceptance

- [x] Every source field has exactly one documented destination; no value, identity, reference, approval, or ordering is lost or invented.
- [x] Runtime builds and validation use only the new responsibility paths; obsolete runtime paths are absent.
- [x] Baseline rendering, publication, indexing, and delivery restrictions remain unchanged.

## Handoff

- Planned routing above; actual model, commands, results, and residual risks are recorded before archival.

## Handoff

- Actual model: Terra (gpt-6.1-terra), medium; no delegation.
- Migration moved and split runtime, template, and synthetic fixture JSON into data, content, and settings; updated loaders, aliases, manifest, provisioning, E2E paths, and tests.
- Passed: focused loader tests; cmd /c pnpm test:content-catalog; cmd /c pnpm check; cmd /c pnpm test:types; cmd /c pnpm verify:boundaries; cmd /c pnpm verify:content.
ode scripts/migrateSiteData.mjs repeat-safe dry run; git diff --check.
- Task 265 owns further template/provisioning refinement; this task preserves the accepted new paths and contracts.

