# 251a - Stage provisioned images under src/assets

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status - fixed. Started and completed 2026-11-23.

Parent: [251 - Responsive images master](../../../../todo/251-responsive-images-master.md).
Related: [250 - OffersCarousel responsive images](250-optimize-offers-responsive-images.md).

## Scope

- Stage externally provisioned OffersCarousel JPEG files into
  `src/assets/generated/offers-responsive-images/` before dev and build.
- Resolve staged files as Astro `ImageMetadata` through `src/assets/` so
  Astro's image endpoint and production `srcset` use the optimized pipeline.
- Keep generated image files out of Git and keep source assets and runtime
  `outputCatalog` behavior independent from generated image staging.
- Preserve existing carousel loading behavior and bundled source image handling.
- Record the distinction between maintained source images and generated
  provisioned images for future responsive-image tasks.

## Execution

- [x] Read workflow, style, architecture, content and verification rules;
  apply `astro-best-practices` and `ponytail`.
- [x] Move the task from backlog to todo and update `.codex/TASKS.md`.
- [x] Stage provisioned JPEGs under ignored `src/assets/generated/` and point
  the generated-image alias there without changing runtime `outputCatalog`.
- [x] Update staging tests and confirm missing-source cleanup removes stale
  generated inputs.
- [x] Run the staging test, OffersCarousel test, style check and production
  build; verify the dev `/_image` response and Git exclusion.
- [x] Review the final diff and record evidence in this handoff.

## Acceptance

- [x] Dev serves generated offers through `/_image` with an image response.
- [x] Production build includes generated, optimized responsive images.
- [x] Provisioned JPEGs remain untracked; `outputCatalog` remains used only for
  its runtime content purpose.
- [x] Dev filesystem restrictions still deny configured `outputCatalog` while
  allowing Astro to transform generated assets from `src/assets/`.
- [x] Staging with no provisioned sources clears stale generated assets.

## Handoff

The staging helper now copies JPEGs from `public/images/offers` into
`src/assets/generated/offers-responsive-images`. `.gitignore` excludes the
generated directory. Astro's `@generated-output` alias points to
`src/assets/generated`; the `outputCatalog` validation remains in place, while
the dev filesystem deny rule protects configured `outputCatalog` without
blocking Astro's `/_image` transformer. The helper no longer reads runtime site
settings.

The helper test passed 2/2. `pnpm build` passed with 39 pages and 81 optimized
image variants, staging 16 provisioned JPEGs. The existing dev server on
`127.0.0.1:4340` served the home page and a generated `/_image` request as
`200 image/webp` (11,342 bytes). A fresh dev server could not be started because
Astro already had a server process for this project; its active config reload
was verified by the successful image request. `pnpm check` reported 461 files
with no diagnostics; Prettier, `check:style`, and `git diff --check` passed.
The OffersCarousel component test passed 5/5. Initial PowerShell `pnpm` shim
execution was blocked, so commands use `pnpm.cmd`; Node tests use a temporary
directory under ignored `output/` because the sandbox denies system temp writes.
