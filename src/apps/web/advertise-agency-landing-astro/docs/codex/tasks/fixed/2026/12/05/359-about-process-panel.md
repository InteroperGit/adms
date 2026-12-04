# 359 - Right panel in the About section

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: archived at user request; verification incomplete

## Scope

- Complete the right-hand panel of the About section to match the approved
  [mockup][mockup].
- Store the four process steps and the closing strapline as independent About
  content, separate from the site's ordering-process content.
- Preserve the existing About introduction, its actions, statistics and their
  data source.
- Keep step order and wording editable in runtime content. Generate displayed
  step numbers from their order.
- Align the “Всё в одних руках” footer band flush with the card's bottom edge,
  without the offset shown in the mockup.
- Keep panel content readable, responsive, and available in both themes.
- Implement the panel as a dedicated `AboutProcessCard.astro` component in the
  About section component directory.
- Highlight the card on pointer hover, following the surface and title glow
  treatment in `ServicePromoCard.astro`. Apply the corresponding highlight when
  the card receives keyboard focus, and honor reduced-motion preferences.

## Execution

- [ ] Read the applicable [project rules][rules] and use
      `ponytail`, `astro-best-practices` and `frontend-design`.
      Implementation: Sol medium. Tests and review: Luna medium. No delegation.
- [ ] Extend the About domain type, strict schema, runtime content, generic
      template, versioned fixture and type-contract fixture with an ordered
      array of step titles and descriptions and a closing strapline.
- [ ] Create `src/components/sections/about/AboutProcessCard.astro` with typed
      props for the ordered steps and strapline. Render a semantic ordered list,
      two-digit decorative numbers from list order, and the strapline in its own
      footer band. Compose this component from `AboutSection.astro`.
- [ ] Style the panel locally with semantic theme tokens. Match the desktop
      mockup proportions while allowing natural height and text wrapping on
      smaller viewports. Match `ServicePromoCard`'s hover surface tint and title
      glow, and provide equivalent focus feedback and reduced-motion behavior.
- [ ] Anchor the footer band flush to the panel's bottom edge with no visual
      offset or gap; keep it in normal layout flow so responsive content can
      expand the panel without overlap or clipping.
- [ ] Update schema, content-export and component tests for the new contract
      and visible ordered panel content.
- [ ] Run `pnpm format` once after edits, then focused About tests and the
      required `pnpm verify` final gates.
- [ ] Review the diff and verify both themes, desktop and narrow layouts,
      readable long text and absence of horizontal overflow. Record actual
      checks and any outstanding limitations in Handoff.

## Acceptance

- [ ] The right panel renders four independently authored steps, in order:
      “Дизайн” / “Макет и визуализация вывески”, “Согласование” /
      “Подготовим документы для согласования”, “Изготовление” /
      “Световые буквы и объёмные конструкции”, and “Монтаж” /
      “Полный монтаж „под ключ“”.
- [ ] The panel displays generated decorative numbers `01` through `04` and
      the closing strapline “Всё в одних руках”.
- [ ] The footer band sits flush against the card's bottom edge, without the
      mockup's offset, at desktop and narrow viewport sizes.
- [ ] The panel is rendered by `AboutProcessCard.astro`, with its own colocated
      `AboutProcessCard.test.ts` covering its semantic content and props.
- [ ] Hovering the card produces a visible surface and title highlight
      consistent with `ServicePromoCard`. Keyboard focus receives equivalent
      feedback, and reduced-motion preferences disable transitions.
- [ ] At desktop width the panel follows the mockup's approximately
      530 × 478 px proportions; at narrower widths, content wraps without
      clipping or horizontal scrolling.
- [ ] Both light and dark themes retain readable text and the intended
      semantic panel and footer-band colors.
- [ ] About statistics, introduction, actions, heading association and
      existing section behavior remain covered and intact.
- [ ] Focused checks pass and the applicable final verification gates pass;
      the handoff reports results without claiming unperformed visual checks.

## Handoff

Archived at user request with verification incomplete. The About process card, content contract, theme
radii and mobile offers changes are present. `pnpm format`, the focused About
tests, content catalog, content blocks and publication policy checks passed.
`pnpm verify` passed through build and built quality; its initial E2E run exposed
outdated expectations, which were updated. The subsequent full `pnpm test:e2e`
run reported 658 passed, 10 skipped and four WebKit timeouts. Three of those
passed in a focused rerun; the desktop contact menu timed out again. Investigate
the repeated WebKit timeout before rerunning the required browser matrix. Visual
acceptance, final review and task index reconciliation remain outstanding.
The `.codex/TASKS.md` index was read-only in this environment.

[mockup]: ../../../../../../../output/claude_code/new_theme/about_section.png
[rules]: ../../../../../rules/index.md
