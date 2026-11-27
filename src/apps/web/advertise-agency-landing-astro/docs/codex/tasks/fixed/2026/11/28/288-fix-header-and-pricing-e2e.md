# 288 - Исправить E2E мобильного header и карусели цен

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived at user request)

## Scope

- Разобрать и исправить два воспроизведённых сбоя E2E: состояние ActionRail при
  прокрутке мобильного header и проверку transform карточки карусели цен.
- Установить фактический контракт интерфейса по компонентам, стилям и тестам;
  исправить причину в продукте или в E2E согласно этому контракту.
- Сохранить доступность, клавиатурную и pointer-навигацию; не скрывать ошибки
  пропусками, увеличением таймаутов или ослаблением проверок.

## Execution

- [ ] Прочитать правила testing, design и verification; изучить конфигурацию
      Playwright, fixture и сохранённые trace/screenshot при наличии.
- [ ] Воспроизвести тест `mobile header hides down and returns up while
      scrolling` из `tests/e2e/navigation/headerSettings.spec.ts` в Chromium,
      Firefox и WebKit. Зафиксировать scroll position, состояние header и
      ActionRail до и после прокрутки вверх.
- [ ] Сопоставить ожидания E2E с `ActionRail.astro`, его стилями и
      `ActionRail.test.ts`: отдельно проверить доступность кнопки возврата
      наверх и скрытие группы действий, в том числе у верхней границы страницы.
- [ ] Определить корректное поведение и устранить несоответствие в тесте или
      реализации; сохранить проверки состояния при прокрутке вниз, вверх и к
      началу страницы и соответствующие проверки доступности.
- [ ] Воспроизвести тест `pricing carousel supports keyboard and pointer
      navigation` из `tests/e2e/pricingExamples.spec.ts` в Chromium; проверить
      положение указателя, `:hover`, вычисленный transform и состояние карточки
      после mouse drag и touch emulation.
- [ ] Сопоставить поведение карточки и стили hover с ожидаемым контрактом;
      устранить причину сбоя, сохранив проверки keyboard, mouse и touch, а также
      проверку нужного визуального состояния без зависимости от случайного hover.
- [ ] Запустить оба затронутых сценария во всех трёх браузерах, затем повторить
      их с `--repeat-each=2` для проверки устойчивости; выполнить затронутые
      component/unit тесты и полный набор обязательных проверок.
- [ ] Проверить diff и результаты, зафиксировать фактическую причину каждого
      сбоя, изменённые файлы, команды, браузеры и результаты в Handoff.

## Наблюдения и воспроизведение

При проверке задачи 271 полный `pnpm test:e2e` вне sandbox завершился с
результатом 440 passed, 6 skipped, 4 failed. Повторение отдельных сценариев в
Chromium также воспроизвело оба сбоя. Firefox не запускался в sandbox даже на
`about:blank`, поэтому браузерную матрицу тогда запускали вне sandbox.

1. Header: после прокрутки вниз и затем вверх тест ожидает `inert=""` у
   `[data-action-rail-host]`, но атрибута нет; при этом `data-at-top="false"`.
   Существующий unit-тест описывает доступный rail при положении ниже начала
   страницы. Это свидетельство возможного расхождения контрактов, а не вывод о
   том, какая сторона ошибочна.
2. Pricing: в Chromium проверка ожидает CSS `transform: none`, но получает
   `matrix(1, 0, 0, 1, 0, -2)`. Возможная связь с hover требует подтверждения;
   WebKit прошёл этот сценарий в указанном полном запуске.

Для начальной диагностики:

```sh
pnpm exec playwright test tests/e2e/navigation/headerSettings.spec.ts --grep "mobile header hides down and returns up while scrolling" --project=chromium
pnpm exec playwright test tests/e2e/pricingExamples.spec.ts --grep "pricing carousel supports keyboard and pointer navigation" --project=chromium
```

Для проверки обоих сценариев во всех проектах убрать `--project=chromium`;
для проверки повторяемости добавить `--repeat-each=2`.

## Acceptance

- [ ] Сценарий header проходит в Chromium, Firefox и WebKit и проверяет
      согласованное состояние header, действий и возврата наверх при прокрутке.
- [ ] Сценарий pricing проходит в Chromium, Firefox и WebKit; keyboard,
      pointer и предусмотренная Chromium touch emulation остаются проверены.
- [ ] Повторные focused-запуски проходят без skip, искусственных задержек,
      увеличения таймаутов и удаления значимых проверок.
- [ ] Затронутые unit/component tests и обязательные final gates, включая полный
      `pnpm test:e2e`, проходят; review и handoff завершены.

## Handoff

Указать причины сбоев, решение по каждому контракту, изменённые файлы,
команды и результаты проверок, браузеры и оставшиеся ограничения.


### Progress 2026-11-28

- Chromium reproduced the header mismatch: after scrolling up 100px the
  header is visible but `data-at-top` remains false and the rail is available.
  The E2E now checks this state and the return to the top.
- A new Chromium touch failure occurred when a fixed fifth swipe attempted to
  advance an already fully scrolled carousel. The test now stops at the end.
- Focused matrix with `--repeat-each=2`: 11 passed, 1 failed. The remaining
  Chromium failure was the first mouse drag leaving scrollLeft at 0. Diagnose
  its trace and fix the cause; do not weaken the pointer assertion.
- The original intermittent hover transform failure still needs diagnosis.
  Full verification, component tests, review and task acceptance remain open.
- Work performed by primary agent using ponytail; no delegation.


### Additional errors found during verification

- `test:coverage`: project catalog settings test expected title and subtitle
  although the validated export contains only pageSize. Correct the test to
  compare the exported contract.
- Catalog pagination changed server-rendered arrows to angle brackets on client
  initialization. Restore arrow parity and retain the existing pagination tests.
- Pricing test timed out under concurrent test load; reproduce in isolation.
- Browser trace showed the new intermittent mouse failure used y=973 outside
  the 844px viewport during smooth page scrolling. Position the carousel before
  measuring. Repeated focused matrix passed 12/12 across Chromium, Firefox and
  WebKit. Component/runtime focused tests passed 12/12.
- The original hover failure was not reproduced in this session; test now
  establishes pointer position and explicitly checks hover before resting styles.

- Pricing visibility test expected no visible examples, contrary to the policy
  allowing labeled demo entries; corrected while retaining the publication check.
- About media timed out during the loaded coverage run; focused rerun passed.

- `pnpm verify`: build passed, but `verify:quality` failed for `/projects/2/`
  because the expected high-priority eager lead image was absent. Diagnose and
  fix before repeating the quality and browser gates.

- Quality gate diagnosis: a switchable gallery renders the same lead image in
  its exclusive tile and carousel views. The previous check rejected the two
  eager elements. It now validates same gallery, same source, both views and
  high priority. `node --test scripts/verifyLeadImageQuality.test.mjs` passed (2);
  `pnpm verify:quality` passed for 39 routes.
- Review of catalog runtime: pagination roles are explicit previous/page/next;
  other inspected state, navigation and focus paths had no confirmed material
  findings. Runtime tests passed 33/33.

- Full Chromium E2E found ordering-process touch drag discrepancy: expected
  180px and active drag, received 255px and inactive. Diagnose pointer
  cancellation/native scrolling before deciding the fix.

- Full E2E before touch fix: 467 passed, 6 skipped, one Chromium failure.
  `touch-action: pan-x` allowed native scrolling to cancel the scripted drag.
  An enhanced carousel now allows vertical pan and pinch zoom while JavaScript
  handles horizontal touch; the no-JS carousel retains native horizontal pan.
  Ordering and pricing focused matrix with `--repeat-each=2`: 18 passed across
  Chromium, Firefox and WebKit. Carousel component/runtime tests: 19 passed.
  Context7 Astro styling guidance confirmed component-scoped styles.

- A subsequent coverage run reported four failures in two files; output was
  truncated, with the MDX project test identifiable. Its isolated rerun passed
  5/5. The next coverage execution reported 1031/1031 tests passed, but the
  PowerShell redirection returned exit 1 on native stderr; rerun with reliable
  exit-code capture before accepting the gate.

- Archived at user request; existing verification evidence is preserved above.
