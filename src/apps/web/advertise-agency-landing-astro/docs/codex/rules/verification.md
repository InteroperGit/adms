# Verification

Use focused checks while editing; run the required final gates once after the
implementation and review are complete. Reuse earlier evidence when later edits
affect only documentation. Any nonzero exit fails its gate: do not weaken
assertions, types, coverage, accessibility or content boundaries to obtain a
pass.

During iteration, choose the smallest check that covers the changed behavior;
see [testing](testing.md#selecting-checks). Run the full sequence only when
required by the user, task or change scope. When a check fails, reproduce the
affected behavior with the smallest relevant check, then rerun only gates whose
inputs or shared contracts the fix can affect. A focused pass does not replace a
required final gate.

## Final gates

Run `pnpm verify` from the application root for the complete sequence below. It
is a read-only source check: it uses `format:check`, never the writing `format`
command. Build and test tools may create generated artifacts in their configured
output directories.

The command runs these gates in order:

```sh
pnpm format:check
pnpm lint
pnpm verify:boundaries
pnpm verify:css
pnpm verify:content
pnpm check
pnpm test:types
pnpm verify:component-tests
pnpm test:coverage
pnpm verify:coverage
pnpm build
pnpm verify:quality
pnpm test:e2e
```

[Test rules](testing.md) define placement, isolation and evidence limits. For
content/compiler changes also run the affected `test:content-catalog`,
`test:content-blocks` and `test:publication-policy` scripts. Build before checks
that consume built output. Do not change runtime content to make tests pass.

Locally, `test:coverage` executes the full Vitest suite with instrumentation; do
not also run `pnpm test` in the same final sequence unless a failure needs
diagnosis without coverage or the commands select different tests. Keep CI's
configured gates unchanged. Record failures honestly, including a missing
coverage report if the suite fails.

For documentation-only changes check formatting, local links/anchors, stale
paths and the final diff. Do not add application tests for prose changes. Keep
existing unrelated failures separate; report them without silently fixing
unrelated files or claiming the whole gate passed.

## Tools and review

Prettier owns formatting (`pnpm format` writes, `format:check` checks).
`pnpm format:content` and `pnpm format:content:check` handle supported runtime
content separately, using `.prettierignore` without `.gitignore`; the project
commands use both. Each also formats or checks article MDX block JSON. ESLint
owns correctness (`lint:fix` applies safe fixes). `pnpm check` uses installed
Astro diagnostics and the hard changed-source column check. No interactive
dependency installation should be needed. Upgrade tooling together with its
Node/TypeScript compatibility and CI configuration; package engine requirements
remain authoritative even if a CI runner uses an older version.

Before handing off, inspect the complete diff and changed-file list. Check
callers, types, configuration, links, generated output and fixture boundaries as
affected. Remove temporary debugging code and unused changes. Report what
changed, verification commands/results and material unresolved limitations. A
failing full suite remains failing despite a focused pass. Release checks and
rollback requirements are in [release](release.md).
