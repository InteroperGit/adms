# 267 - Apply operating mode to integrations and forms

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** fixed at user request; verification and receiver-side enforcement remain open. Execute before 268.

## Scope

- In setup mode render local map/review fallbacks and prevent provider requests regardless of configured enabled flags.
- In setup mode block real inquiry submission, challenge-provider loading, and external delivery while preserving consent, entered input, contact fallback, accessibility, and honest unavailable feedback.
- In live mode preserve independent integration flags, provider settings, delivery gates, trusted form context, and existing fallback behavior.
- Update regrouped settings/content loaders, components, server boundaries, fixtures, and browser tests together; never simulate success.

## Execution

- [x] Trace every provider, form, challenge, endpoint, and fallback entry point.
- [ ] Implement server-enforced setup/live boundaries and update affected components and tests.
- [ ] Cover enabled/disabled combinations, no-JavaScript behavior, keyboard/focus, input preservation, and intercepted network requests.
- [ ] Run focused integration/component/browser tests and `pnpm check`.
- [ ] Record handoff and link 264-266 evidence.

## Acceptance

- [ ] Setup cannot initiate Yandex or real inquiry requests and displays local fallbacks.
- [ ] Live respects independent integration and delivery gates without fake success or lost input.

## Handoff

- Site and inquiry loaders gate validated integration flags on site mode;
  disabled forms do not initialize SmartCaptcha. The static application has no
  receiving endpoint; an external recipient must enforce its own delivery gate.
- Focused Vitest: 58 passed. Setup Chromium: two scenarios passed, but the
  Playwright process required interruption during shutdown. `pnpm check` passed.
- Final format and lint fail on the baseline recorded in task 269. Coverage:
  1007 passed, 11 failed, one suite failed to load; no coverage report generated.
  Boundaries, content, types, component-test inventory, build and quality passed.
- Browser matrix was interrupted after Firefox page crashes and WebKit timeouts
  overwhelmed the machine. Setup
  cross-browser verification and receiver-side enforcement remain unresolved.
- Dependencies: [264](./264-regroup-site-data.md),
  [265](./265-regroup-site-templates-and-fixtures.md),
  [266](./266-centralize-site-mode.md).
