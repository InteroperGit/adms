# 412. Centralize order form contacts and parameters

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Status:** fixed
- **Completed:** 2026-12-13

## Scope

- Put shared `name`, `email`, and `phone` settings under `orderForm.fields`.
- Render shared contact fields from `OrderForm` without contact props.
- Render service-specific fields through one regular slot inside a closed native disclosure.
- Keep native validation, disabled fieldset behavior, reset, CAPTCHA, consent, status, payload, and no-JavaScript behavior.
- Remove duplicate contact fields and local disclosure markup from inquiry and LED letters forms.
- Keep runtime content and test fixtures aligned with the schema.

## Execution

### Preparation

- [x] Move task 412 to `todo` and update `.codex/TASKS.md`.
- [x] Read the applicable workflow, code style, architecture, design, inquiries, testing, and verification rules.
- [x] Apply ponytail, astro-best-practices, and STE80 Humanizer guidance without delegation.

### Implementation

- [x] Add typed `orderForm.fields` settings and validation for `name`, `email`, and `phone`.
- [x] Move contact rendering to `OrderFormContactFields.astro` and add its colocated test.
- [x] Add `OrderFormDetails.astro` with a closed native `<details>`, the exact summary, heading `2 Параметры`, slot, focus style, and 44px summary height.
- [x] Render `OrderFormContactFields` and `OrderFormDetails` from `OrderForm` inside the disabled fieldset.
- [x] Pass only service-specific fields through the regular `OrderForm` slot.
- [x] Remove the old inquiry contact component, its test, duplicated caller fields, and local LED letters disclosure.
- [x] Keep service-specific fields, choices, hidden identifiers, conditional contact logic, payload, CAPTCHA, consent, statuses, and no-JavaScript feedback.
- [x] Migrate template, fixture, and runtime `orderInquiry.json` content. Remove `detailsTitle`, `contactTitle`, and `submitHint`.
- [ ] Rename `orderForm.behavior.test.ts` to `orderForm.test.ts`; Windows cannot keep this name beside the existing `OrderForm.test.ts`. The restriction is recorded in fixed task 410, and both required test suites remain colocated.

### Focused checks

- [x] Run `pnpm format`; encoding and Prettier passed.
- [x] Run focused component, content, and validation tests: 27 tests passed.
- [x] Run `pnpm check`: 0 errors, 0 warnings, 0 hints before the runtime content fix; rerun is pending only if requested.
- [x] Verify no stale `InquiryContactFields`, contact props, old contact keys, or local disclosure references remain in source and fixtures.

### Final review

- [ ] Run the full `pnpm verify`; the user stopped this run. Before stopping, Vitest reported one unrelated failure in `src/components/features/articles/ContentBlocks.test.ts`.
- [ ] Review the complete diff and archive the task only after all checks pass and the test-name limitation is resolved or explicitly accepted.

## Acceptance

- [x] `OrderForm` always renders shared `name`, `email`, and `phone` fields from `orderForm.fields`.
- [x] Inquiry and LED letters forms contain no duplicate shared contact fields.
- [x] Both forms place service-specific fields inside one closed shared disclosure.
- [x] The disclosure uses the exact summary, heading `2 Параметры`, native keyboard focus, responsive styling, and dark-theme-compatible tokens.
- [x] Inquiry-specific and LED letters-specific fields preserve names, values, limits, and submission behavior.
- [x] Hidden `serviceId` and `projectId`, consent, CAPTCHA, status, and no-JavaScript behavior remain present.
- [x] Runtime content now satisfies the schema: contacts are under `orderForm.fields`, and removed keys are absent.
- [x] Regression tests cover the runtime contract and the new disclosure component.
- [ ] Full verification passes; it was intentionally stopped at the user's request.

## Handoff

Archived on 2026-12-13 at the user's request without further tests or source changes. The full verification item and Windows test filename limitation remain open and unchecked.

Implemented shared contact configuration and rendering in `src/components/forms/order-form/`, extracted the disclosure into `OrderFormDetails.astro`, removed duplicate inquiry and LED letters markup, and migrated runtime content plus fixtures.

Focused evidence:

- `pnpm format` passed, including encoding verification.
- `pnpm exec vitest run src/validation/forms/orderInquiry.test.ts src/content/common/orderInquiry.test.ts src/components/forms/order-form/OrderFormDetails.test.ts src/components/forms/order-form/OrderFormContactFields.test.ts` passed: 4 files, 27 tests.
- Earlier `pnpm check` passed with 0 errors, 0 warnings, and 0 hints before the runtime-only JSON correction.

Open items:

- Full `pnpm verify` remains pending because the user stopped it. The interrupted run exposed an unrelated `ContentBlocks.test.ts` failure.
- The requested lowercase test filename cannot coexist with `OrderForm.test.ts` on Windows. The behavior test remains `orderForm.behavior.test.ts` to preserve both test suites and the repository's component-test contract.
