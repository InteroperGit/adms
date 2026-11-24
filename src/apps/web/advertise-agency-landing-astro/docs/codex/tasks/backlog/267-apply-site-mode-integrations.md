# 267 - Apply operating mode to integrations and forms

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Status:** backlog. Depends on 264-266; execute before 268.

## Scope

- In setup mode render local map/review fallbacks and prevent provider requests regardless of configured enabled flags.
- In setup mode block real inquiry submission, challenge-provider loading, and external delivery while preserving consent, entered input, contact fallback, accessibility, and honest unavailable feedback.
- In live mode preserve independent integration flags, provider settings, delivery gates, trusted form context, and existing fallback behavior.
- Update regrouped settings/content loaders, components, server boundaries, fixtures, and browser tests together; never simulate success.

## Execution

- [ ] Trace every provider, form, challenge, endpoint, and fallback entry point.
- [ ] Implement server-enforced setup/live boundaries and update affected components and tests.
- [ ] Cover enabled/disabled combinations, no-JavaScript behavior, keyboard/focus, input preservation, and intercepted network requests.
- [ ] Run focused integration/component/browser tests and `pnpm check`.
- [ ] Record handoff and link 264-266 evidence.

## Acceptance

- [ ] Setup cannot initiate Yandex or real inquiry requests and displays local fallbacks.
- [ ] Live respects independent integration and delivery gates without fake success or lost input.

## Handoff

- Planned routing above; actual commands, results, and residual risks are recorded before archival.
