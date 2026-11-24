# 263 - Localize service article images

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

**Status:** fixed at user request; verification incomplete.

## Scope

- Inventory service images on the source site and map each image to its owning
  service and existing article or catalog record. Record source URLs, actual
  dimensions and any unavailable or ambiguous matches; do not invent them.
- Copy the appropriate images into `data/content/media/articles/services/`,
  with a separate directory for each service article.
- Update service MDX and the relevant catalog data so article images and service
  cards on the home page use the corresponding local service images. Preserve
  service IDs, editorial meaning, alt text, publication status and ordering;
  adjust image metadata when required by the actual files.
- Use the existing `/media/articles/` staging and resolution pipeline. Preserve
  image rights and provenance; do not present unverified material as approved.
- Keep runtime media outside version control and use fixture media under
  `tests/fixtures/content/` for repeatable checks.

## Execution

- [ ] Read the applicable content, architecture, testing and verification
      rules; apply `ponytail` and applicable Astro/browser skills. Sol performs
      implementation, verification and review; no delegation is planned.
- [ ] Inventory source images, map service ownership and record availability,
      dimensions and provenance before changing content.
- [x] Copy media into service-specific directories and update MDX and catalog
      references, including the home page service section.
- [ ] Add or update focused fixture-based checks for staging and rendering;
      verify the built home page and service articles in a browser.
- [ ] Run `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check`,
      relevant content and component tests, `pnpm format:check` and
      `pnpm build`; review changes and record results and unresolved sources.
- [ ] Complete acceptance and handoff, then move the task to `fixed` and update
      the index. Leave missing source material or permissions explicitly open.

## Acceptance

- [ ] Each service image used in MDX and its home-page card has a verified
      mapping to the intended service and a local article-media path.
- [ ] Images are organized by service and load from the built site without
      relying on the original image host; dimensions and alt text are correct.
- [ ] Source, rights and any unavailable or ambiguous images are recorded;
      no approval or factual provenance is fabricated.
- [ ] Focused checks, content and boundary validation, build and browser checks
      pass, with results documented in Handoff.

## Handoff

Archived at user request with the unchecked items and failures below open.

2026-11-25: Per user direction, reused the current service-card stock images
for the five service articles and cards. Storefront (1081 x 646) serves
svetovye-bukvy, vyveski, obyomnye-konstruktsii and montazh; neon-sign
(1100 x 733) serves neon. Files are copied to individual service directories
under the ignored runtime media root. Images are demonstrations, not agency
work; existing approval states remain unchanged. The earlier source document
is available in Git history at commit 91423807^:

- https://commons.wikimedia.org/wiki/File:Houston_Storefront_PR828_2011_-_Restoration_Hardware.jpg
- https://commons.wikimedia.org/wiki/File:Neon_Sign.jpg
- https://shotstash.com/photo/neon-sign/

The historical document identifies both as CC0 1.0; independent permission
review remains open. Boundary, content, Astro checks, focused staging test,
content catalog, block and publication tests, format and build passed before
the final provenance-only edit; content, block and publication checks and build
passed again after that edit. Full test: 1001 passed, 10 failed on existing
`sizes` expectations across components. Coverage repeated the same 10 failures; coverage verification could not find
its output. Full E2E was interrupted after repeated Firefox crashes; the focused
services test reproduced `browserContext.newPage: Target crashed`. The
Chromium services fixture test passed. Actual runtime pages still need browser
acceptance. `verify:quality` and the final build passed. Runtime content is ignored by Git and must be supplied separately.

### Earlier investigation

The five existing service articles use local demo illustrations; home cards use
stock carousel images. The prior task 262 handoff does not identify the source
site or service image URLs. The contact address suggests reklamaster.ru, but
its relationship to the requested source is unverified and the browsing tool
could not access it. Image ownership, dimensions and rights remain unverified.
No runtime content was changed. Resume by identifying an accessible source and
inventorying its service images before replacing the existing media. All
implementation and acceptance checks remain open; no verification was run.
