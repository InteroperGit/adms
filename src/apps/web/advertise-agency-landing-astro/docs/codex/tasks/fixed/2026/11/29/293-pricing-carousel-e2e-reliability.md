# 293 - Надёжность E2E-тестов ценовой карусели

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Статус:** fixed по запросу пользователя; итоговая проверка не пройдена.

## Scope

- Проверить корректность теста обрезания карточки при hover относительно
  фактически обрезающих контейнеров; сохранить предусмотренный частичный
  показ соседних карточек.
- Разделить проверки ширин и независимые сценарии навигации так, чтобы отказ
  одного сценария не скрывал результаты остальных и состояние не переносилось
  между ними.
- Гарантировать освобождение CDP-сессии touch-сценария при ошибках.
- Проверить, влияет ли cookie-баннер на доступность проверяемых элементов;
  изолировать согласие там, где баннер не является предметом сценария.
- Сохранить проверки геометрии, клавиатуры, мыши, touch, фокуса, hover,
  reduced motion и работы без JavaScript без ослабления утверждений.
- Ограничить изменения тестами ценовой карусели и необходимыми локальными
  средствами тестирования; не менять поведение приложения без доказанной
  ошибки и отдельного решения о расширении задачи.

## Execution

Применить `ponytail` и правила проекта; одна сессия может последовательно
выполнить роли без делегирования. Использовать небольшие локальные помощники
только при подтверждённой пользе; page object не является требованием.

- [x] Изучить `tests/e2e/pricingExamples.spec.ts`, CSS карусели и затронутые
      фикстуры; уточнить фактические границы обрезания и влияние баннера.
- [x] Исправить проверку обрезания и изолировать независимые сценарии и ширины.
- [x] Обеспечить очистку CDP и устранить подтверждённое влияние баннера.
- [x] Запустить целевой Playwright-спек в Chromium, Firefox и WebKit; проверить
      форматирование и lint изменённых файлов.
- [ ] Выполнить применимые итоговые проверки по правилам проекта с учётом
      действующих ограничений пользователя на общий запуск тестов.
- [x] Проверить diff, устранить замечания и записать результаты в handoff.

## Acceptance

- [x] Тест определяет обрезание hover-карточки соответствующим контейнером,
      не запрещая намеренно видимые части соседних карточек.
- [x] Результаты ширин и независимых сценариев отображаются отдельно; каждый
      сценарий начинает работу с изолированным состоянием.
- [x] CDP-сессия освобождается и при успешном выполнении, и при ошибке.
- [x] Сценарии взаимодействия учитывают cookie-баннер и проверяют фактическую
      доступность элементов там, где это входит в их назначение.
- [x] Прежние проверки поведения сохранены и целевой спек проходит во всех
      трёх браузерах.
- [x] Результаты обязательных проверок и оставшиеся ограничения записаны.

## Handoff

Задача создана по итогам обсуждения ревью
`output/claude_code/pricing-carousel-review.md`. Файл в `output/` временный:
основные требования сохранены выше. Полный запуск тестов ранее был исключён
пользователем; не считать целевые проверки заменой обязательного `pnpm verify`.


### Progress 2026-11-29

- Breakpoints and keyboard, mouse, touch and focus scenarios split; hover
  checks both vertical clipping containers; CDP session detached in finally.
- Focused ESLint passed; Chromium touch passed after restoring viewport setup.
- Initial matrix interrupted after Firefox page-creation crashes and WebKit
  failures at 767 and 768 pixels. Diagnose those failures and rerun the matrix.
- Confirm cookie banner impact, complete isolation and required final checks,
  review the diff, and reconcile all checkboxes before closing.
- Work performed by the primary agent; no delegation.

### Continuation 2026-11-29

- Chromium: 14 passed; WebKit: 13 passed, touch skipped (CDP only).
  Firefox: 13 passed, touch skipped, outside sandbox; inside sandbox Firefox
  crashed at page creation. WebKit widths 767 and 768 passed on repeat.
- Consent is accepted in interactive JavaScript scenarios; enlarged-text
  inquiry uses a trial click to verify it receives pointer events. Confirm the
  banner impact separately before closing the remaining acceptance item.
- Passed: changed-file Prettier and ESLint, pnpm lint, pnpm check,
  verify:boundaries, verify:content, test:types, verify:component-tests,
  build, verify:quality and git diff --check. Full format:check failed on
  five unrelated files: scripts/devMode.mjs,
  src/validation/policies/servicePublication.test.ts,
  tests/e2e/inquiry/setupMode.spec.ts, tests/integration/articlesContent.test.ts,
  and tests/integration/shellHomeLegal.test.ts.
- Full pnpm verify remains unrun because its full test suites were previously
  excluded by the user. Complete remaining checks and review before closure.

### Verification continuation 2026-11-29

- Chromium probe at 390 x 844: with the banner visible, the first pricing
  inquiry received pointer events after scrolling into view. Interactive
  JavaScript scenarios accept consent and enlarged-text uses a trial click.
- `pnpm verify` stopped at format:check on the five unrelated files listed
  above. `pnpm test:coverage` failed: 31 files failed, 147 passed; 13 tests
  failed and 887 passed. Failures include missing SITE_MODE.
  `pnpm verify:coverage` could not find coverage-final.json.
- Full E2E matrix is running separately outside the sandbox for Firefox.

### Full verification results 2026-11-29

- `pnpm verify` stopped at format:check on the five files listed above.
  A later format:check passed after those files changed externally.
- `pnpm test:coverage` failed twice: 31 test files failed, 147 passed;
  13 tests failed, 887 passed. The root error is missing `SITE_MODE`;
  inquiry integration and Reviews also report a Vitest mock error wrapping
  that same cause. Pricing and services assertion failures expected their
  own validation errors but received the missing-mode error.
- With `SITE_MODE=development`, focused `src/content/pricing.test.ts` had
  3 passes and 1 failure: demo image must use a local `/src/assets/` original.
- `pnpm verify:coverage` failed because `coverage/coverage-final.json` was
  not produced by the failing suite.
- Full `pnpm test:e2e --workers=1` outside sandbox: 538 passed, 8 skipped,
  3 failed. `tests/e2e/media/gallery.spec.ts:166` failed in Chromium, Firefox
  and WebKit: `.gallery-view` intercepts the close button click until timeout.
  Traces and screenshots are in `output/playwright/results/`.
- Earlier diagnostics: Firefox page creation crashed inside the sandbox but
  passed outside it; WebKit 767/768 failed in the interrupted parallel run and
  passed in subsequent serial runs. The first isolated Chromium touch test
  failed after losing scroll setup; restoring it passed. A parallel retry
  initially failed because the fixture preview port was already occupied.
- Full E2E is complete; `pnpm verify` remains failed and the final gate item
  stays open. These failures are outside the carousel task scope.

Coverage failed files are listed in [task 296](../../../../backlog/296-site-mode-test-failures.md).

Archived at the user's request without further tests; the failed final gate
remains unchecked and its recorded failures remain unresolved.

Detailed coverage output: `output/task-293/coverage.log` (ignored artifact).
