# 255 - Responsive article, gallery and video media

- **Executor:** Sol (\`gpt-6.1-sol\`), reasoning: \`medium\`.
- **Tester:** Luna (\`gpt-6-luna\`), reasoning: \`medium\`.
- **Reviewer:** Luna (\`gpt-6-luna\`), reasoning: \`medium\`.

Status: fixed. Completed 2026-11-24.

## Scope

- Cover article \`ImageBlock\`, \`ImageGalleryBlock\`, shared gallery tiles,
  lightbox runtime and media resolver integration.
- Keep article media under \`data/content/media/articles/\` on the shared
  staging and Astro asset pipeline.
- Resolve video posters through the same image pipeline and keep native video
  fallback behavior.

## Execution

- [x] Read the applicable workflow, style, design, testing and verification
  rules.
- [x] Apply \`astro-best-practices\` and \`ponytail\`.
- [x] Use responsive sizes for standalone images, gallery lead tiles,
  secondary tiles and lightbox thumbnails.
- [x] Preserve native image links when JavaScript is unavailable.
- [x] Verify runtime article media staging and resolver output.
- [x] Normalize video MIME detection for uppercase extensions.
- [x] Run focused component and runtime media tests.
- [x] Run article media browser scenarios and inspect the final diff.

## Acceptance

- [x] Lightbox opens each gallery image and restores focus after closing.
- [x] Gallery and article images select resources for their actual layout
  slots and preserve intrinsic dimensions.
- [x] Video posters resolve through the shared asset pipeline.
- [x] Runtime article media is staged from
  \`data/content/media/articles/\`.
- [x] Verification results are recorded below.

## Handoff

- Changed responsive gallery slot sizes in
  \`src/components/ui/media/ImageGalleryTiles.astro\` and its test.
- Resolved video posters and normalized case-insensitive video extensions in
  \`src/components/features/articles/blocks/VideoBlock.astro\`; added coverage.
- \`pnpm build\` passed and staged 22 runtime media files.
- \`pnpm check\`, \`pnpm check:style\`, \`pnpm verify:boundaries\` and
  \`pnpm verify:content\` passed.
- Focused media Vitest passed (63 tests).
- Gallery and content-media Playwright passed 45/45 on Chromium, Firefox and
  WebKit.

Unrelated working-tree changes for tasks 254 and 256 were preserved.
