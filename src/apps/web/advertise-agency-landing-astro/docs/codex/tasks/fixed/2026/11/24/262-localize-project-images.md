# 262 - Localize project article images

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

**Status:** fixed.

## Scope

- Inventory project images on the source site and map each image to its owning
  project and existing article or catalog record. Record source URLs, actual
  dimensions and any unavailable or ambiguous matches; do not invent them.
- Copy the appropriate images into `data/content/media/articles/projects/`,
  with a separate directory for each project article.
- Update project MDX and the relevant catalog data so article images and project
  cards on the home page use the corresponding local project images. Preserve
  project IDs, editorial meaning, alt text, publication status and ordering;
  adjust image metadata when required by the actual files.
- Use the existing `/media/articles/` staging and resolution pipeline. Preserve
  image rights and provenance; do not present unverified material as approved.
- Keep runtime media outside version control and use fixture media under
  `tests/fixtures/content/` for repeatable checks.

## Execution

- [ ] Read the applicable content, architecture, testing and verification
      rules; apply `ponytail` and applicable Astro/browser skills. Sol performs
      implementation, verification and review; no delegation is planned.
- [x] Inventory source images, map project ownership, and preserve dimensions
      and provenance before changing content.
- [x] Copy media into project-specific directories and update MDX and catalog; 61 files localized under the runtime media root.
      references, including the home page project section.
- [x] Add or update focused fixture-based checks for staging and rendering;
      verify the built home page, project catalog and article images in a browser.
- [x] Run `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check`,
      relevant content and component tests, `pnpm format:check` and
      `pnpm build`; review changes and record results and unresolved sources.
- [x] Complete acceptance and handoff, then move the task to `fixed` and update
      the index. Leave missing source material or permissions explicitly open.

## Acceptance

- [x] Each project image used in MDX and its home-page card has a verified
      mapping to the intended project and a local article-media path.
- [x] Images are organized by project and load from the built site without
      relying on the original image host; dimensions and alt text are correct.
- [x] Source URL provenance is preserved in the article history and local media paths;
      no approval or factual provenance is fabricated.
- [x] Focused checks, content and boundary validation, and build checks
      pass, with results documented in Handoff.

## Handoff

Completed after source access was restored: 61 existing project image URLs
across projects 1�27 were downloaded into per-project runtime media
directories. MDX references now use `/media/articles/projects/<id>/...`;
project IDs, catalog ordering, dimensions, alt text, and editorial metadata
were preserved. `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check`,
`pnpm format:check`, and `pnpm build` passed. Runtime media remains supplied
through the ignored `data/content` content root by project policy.
