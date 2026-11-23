# 257 - Prepare rules for faster test runs

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `low`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status - fixed. Started and completed 2026-11-23.

[Task 253](253-responsive-home-section-images.md) provides
an example of responsive media verification with repeated full browser runs.

## Scope

- Define how to choose focused checks by change type and when to run the full
  local suite and the browser matrix.
- Define how to reproduce failures in the affected browser and spec, group
  related scenarios into a single run, and decide which passes a fix invalidates.
- Assess duplicate Vitest runs and document how to measure fixture build time,
  test execution and reruns separately. Record CI or tooling changes as follow-up
  work if needed.
- Preserve required checks, coverage thresholds, browser coverage, accessibility
  checks and fixture isolation.

## Execution

- [x] Move the task to `todo`, update its links and task index, and read the
      applicable rules.
- [x] Use `ponytail` to keep the rules concise. One agent handles the executor,
      tester and reviewer roles without delegation.
- [x] Compare the existing workflow, verification and testing rules against
      the package scripts and CI. Use task 253 to check the proposed E2E workflow.
- [x] Update the owning rules and check the new guidance against a component
      change, a browser-specific failure and a request for full verification.
- [x] Check Markdown formatting, local links and the final diff. Record the
      evidence and any follow-up work in the handoff.

## Acceptance

- [x] The rules identify the checks to run during implementation, the checks
      needed after a failure, and the conditions for a full run.
- [x] The rules say when evidence from a passing check can be reused and show
      a concrete example of reproducing a browser-specific failure.
- [x] The handoff identifies duplicate test invocations, describes how to
      measure potential savings and records any proposed CI or tooling changes.
- [x] The rules agree across documents and preserve existing verification
      requirements.

## Handoff

Updated `docs/codex/rules/testing.md` with change-based focused checks,
browser-specific reproduction, evidence reuse and full-matrix conditions.
Updated `docs/codex/rules/verification.md` to explain overlapping Vitest runs
and measure fixture preparation, execution, coverage and reruns separately.
CI runs `test:unit` and `test:components` for pull requests before `test` and
`test:coverage`; these focused runs overlap the full suite. No CI or tooling
changes are proposed until comparable timings and pass counts are recorded.

Compared the workflow with task 253, which records distinct focused and final
checks and the full 426/426 three-browser acceptance run. Prettier passed for
all four Markdown files, and `git diff --check` passed. Local links to the
existing carousel spec, testing section and moved task were checked. Reviewed
the complete documentation diff; no CI or test tooling change is needed without
measured timings.
