# 409. Выделить общую оболочку формы заказа

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.

Status: fixed (administratively closed per user request; checks remain open)

## Goal

Make both order forms use one shared component for the form surface and common
submission controls. Keep form-specific fields and content in their existing
components.

## Scope

- Add `src/components/forms/order-form/OrderForm.astro` as the shared HTML form
  wrapper used by `OrderInquiryForm.astro` and `LedLettersForm.astro`.
- Move the common form surface styles from both forms into `OrderForm`, while
  keeping field-group and service-specific styles with their fields.
- Let each caller provide its form-specific field markup through the default
  Astro slot. Include hidden context fields, fieldsets, captcha, and consent
  markup in that slot where required by the form.
- Make `OrderForm` render the form element and preserve each caller's form
  selector (`data-inquiry` or `data-led-letters`), submission configuration,
  feedback data, timeout, endpoint, method, and status description.
- Make `OrderForm` render the complete shared InquiryForm block after the field
  slot, starting with its horizontal rule and including consent, submit button,
  submission status, and no-JavaScript feedback. Preserve each caller's current
  button text and feedback content.
- Rename `InquirySubmissionStatus.astro` and its colocated test to
  `OrderSubmissionStatus.astro` and `OrderSubmissionStatus.test.ts`. Update all
  imports and callers, including forms and any other current consumers.
- Keep `InquiryFormLayout.astro` as the outer section layout for guidance,
  phone, work hours, and the caller slot. Do not combine it with `OrderForm`.
- Keep `initializeInquiry` and its form-specific selectors in the existing
  callers. Preserve validation, payload, CAPTCHA, retry, error, and success
  behavior.
- Preserve the consent legal wording, privacy and terms links, and unchecked
  initial checkbox state in `forms/order-form/OrderConsent.astro`.
- Update the article form block and order inquiry section only as needed to
  preserve their existing composition and context.
- Add a colocated `OrderForm.test.ts` and update the tests for both callers and
  the renamed status component. Do not add dependencies or change backend
  configuration.

## Execution

### Preparation

- [x] Keep this task in `todo` under its existing filename.
- [ ] Update `.codex/TASKS.md` with this task's current status and next action;
      the index was unavailable in this workspace.
- [x] Read applicable workflow, code style, architecture, design, inquiries,
      testing, and verification rules.
- [x] Apply `ponytail`, `astro-best-practices`, `frontend-design`, and STE80
      Humanizer. Work sequentially without delegation.

### Components and callers

- [x] Implement the `OrderForm` props and slot from the existing form
      attributes and markup. Keep caller-specific form data explicit and avoid
      duplicating the `<form>` element in either caller.
- [x] Move the shared InquiryForm block from its bottom `<hr>` through consent,
      submit button, submission status, and no-JavaScript feedback into
      `OrderForm`. Keep responsive field layouts with their form-specific
      fields.
- [x] Migrate `OrderInquiryForm` and `LedLettersForm` to `OrderForm`, preserving
      their selectors, data attributes, status IDs, fields, hidden context,
      captcha, shared InquiryForm consent, and initialization handlers.
- [x] Rename the status component and test, then update every import and
      consumer found by repository search.
- [x] Review `OrderFormBlock` and `OrderInquirySection` composition and update
      them only where the migration requires it.

### Tests and acceptance checks

- [x] Test `OrderForm` rendering, slot placement, caller-specific attributes,
      separator, button, status association, and no-JavaScript feedback.
- [x] Update caller tests to verify initial disabled submission, consent and
      legal links, Inquiry fields, LedLetters fields and hidden context, captcha
      behavior, and existing form selectors/configuration.
- [x] Update status component coverage under its new name and preserve its
      accessible live status behavior.
- [x] Run focused component tests for `OrderForm`, `OrderInquiryForm`,
      `LedLettersForm`, and `OrderSubmissionStatus`, plus `pnpm check`.
- [x] Run `pnpm format` before checks.
- [ ] Run `pnpm verify` and applicable browser checks for keyboard use,
      responsive layouts, themes, and the no-JavaScript fallback.
- [x] Search for stale `InquirySubmissionStatus` references and record results
      and limitations in the task handoff.
- [ ] Review the complete final diff after all task edits.

## Acceptance

- [x] Both `OrderInquiryForm` and `LedLettersForm` render through one
      `OrderForm` component and provide their unique content through its slot.
- [x] Each rendered form retains its existing selector, method, endpoint,
      timeout, enabled state, feedback data, unique status ID, and form
      description association.
- [x] Each form renders the shared bottom block through `OrderForm`, starting
      with one horizontal rule and including shared consent, one submit button,
      one accessible submission status, and no-JavaScript feedback.
- [x] Consent remains form-specific, unchecked by default, and includes the
      same legal wording and links.
- [x] Inquiry and LedLetters fields, hidden project/service context, and
      conditional captcha remain inside the correct form.
- [x] Both forms continue to initialize through `initializeInquiry` and retain
      their validation, payload, delivery, retry, and failure behavior.
- [x] No source or test import refers to `InquirySubmissionStatus`; the renamed
      `OrderSubmissionStatus` is covered by its colocated test.
- [ ] Focused checks, required final gates, applicable browser checks, and diff
      review pass. The handoff records actual evidence.

## Handoff

Complete during implementation. Record the actual model and reasoning used,
changed files, verification commands and results, review resolution, and any
remaining limitation.

Implementation handoff:

- Execution used GPT-6.2 (`gpt-6.2-sol`); applicable project rules and the
  Astro skill were followed sequentially without delegation.
- `OrderForm`, `OrderSubmissionStatus`, and `OrderConsent` with colocated tests
  are in `src/components/forms/order-form/`. Both callers use `OrderForm`;
  `InquiryFormLayout` and `orderInquiry` remain in `forms/shared`.
- SmartCaptcha remains in its current caller/logic locations and is deferred to
  a separate task as requested.
- Passed: focused component tests (5 files, 9 tests), `pnpm check`,
  `pnpm verify:css`, changed-file encoding and formatting checks, and
  `git diff --check`. Source/test search found no stale imports; historical task
  records retain old paths intentionally.
- Not run per user instruction: full `pnpm verify`, coverage, build, and browser
  checks. The final-gates checklist item remains open.
- `.codex/TASKS.md` could not be updated because `.codex` is read-only in this
  workspace. The task was moved to `fixed` at the user's request with the
  outstanding verification items left unchecked.

