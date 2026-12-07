# 374 - Extract the services card matrix into a component

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (2026-12-07)
Follows the services section foundation in
[task 369](../../../../todo/369-redesign-services-section.md).

## Scope

- Move the services grid into `ServicesCardGrid.astro`, following `IntroductionCardGrid.astro`.
- Match the matrix in `output/claude_code/new_theme/services_section.png` using presentation settings from runtime content.
- Leave `Introduction` unchanged. Keep service copy and presentation settings in content.
- Do not run the full test suite or `pnpm verify`.

## Execution

- Skills: `astro-best-practices` and `ponytail`. No delegation; the primary agent handles implementation, focused checks, and review sequentially.
- [x] Read the Astro, testing, and content rules, task 369, and current grid components.
- [x] Create `ServicesCardGrid.astro` and move `ServicePromoCard` rendering and grid geometry into it.
- [x] On desktop, create four columns with square cells. Read card width and height from `presentation`.
- [x] On narrow screens, use one column with equal card heights. Preserve content order and surface variants.
- [x] Use the new grid component in `ServicesSection.astro`. Keep the section heading, description, and action there.
- [x] Apply the filled action only to the full-width card, as specified by runtime content.
- [x] Add or update an eight-card fixture and focused tests for desktop placement, mobile layout, and the filled action.
- [x] Run formatting, `pnpm verify:content`, `pnpm check`, and affected focused tests. Do not run the full suite or `pnpm verify`.
- [x] Review the diff and record files, commands, results, and remaining limits in Handoff.

## Acceptance

- [x] `ServicesSection.astro` uses the separate `ServicesCardGrid.astro` component.
- [x] Desktop placement matches the eight-card mockup: one 2x1 card, two 1x1 cards, four 1x1 cards, and one 4x1 card at the bottom across three rows.
- [x] Matrix cells stay square and scale with the container width.
- [x] On narrow screens, cards use one column and equal heights while preserving order and surface variants.
- [x] Only the bottom full-width card has a filled action.
- [x] Runtime content remains the source for card sizes, order, variants, copy, and action style.
- [x] Focused checks pass. The full test suite and `pnpm verify` were not run.

## Handoff

Implemented in `src/components/sections/services/ServicesCardGrid.astro`; focused tests pass. `pnpm.cmd format`, `pnpm.cmd verify:content`, and `pnpm.cmd check` pass. The full test suite and `pnpm verify` were not run by task scope.


