# 353 — Переработать мобильное меню по макету

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed at user request; final verification remains incomplete.

## Scope

- Переработать открытое мобильное меню по локальному образцу
  `output/claude_code/mobile_menu.png`: под шапкой цветная панель с
  закругленными нижними углами, вертикальные текстовые пункты без иконок,
  разделители и расположенные под ними адрес и телефон с круглыми иконками.
- Высоту панели определять по содержимому; на коротком экране обеспечивать
  прокрутку содержимого и доступ ко всем элементам.
- Использовать существующие пункты меню и данные контактов сайта. Адрес и
  телефон выводить существующими `site-shell/contacts/Address.astro` и
  `Call.astro`, обеспечив их видимость и оформление внутри мобильного меню.
- Применять к пунктам меню шрифт текущей темы через настройки `src/styles`,
  как в десктопной навигации; для темы на образце это Oswald. Не закреплять
  Oswald отдельно от настроек темы.
- Сохранить поведение шапки, ссылки, доступность, открытие и закрытие меню,
  управление фокусом и переходы; учитывать обе темы и длинные значения.

## Execution

- [x] Прочитать применимые правила, `astro-best-practices` и `ponytail`;
      проверить текущие компоненты, настройки типографики и тесты. Исполнитель:
      Sol medium; тестирование и review: Luna medium; делегирование по
      необходимости согласно правилам проекта.
- [x] Обновить мобильную навигацию и диалог, передать данные контактов из
      шапки и использовать общие компоненты адреса и телефона. Сохранить
      корректную обработку ссылок контактов при закрытии меню.
- [x] Обновить затронутые компонентные и браузерные проверки; после правок
      выполнить `pnpm format`, затем целевые проверки и `pnpm check`.
- [x] Проверить отображение по макету, обе темы, узкий и короткий экран,
      длинные контакты, клавиатуру и видимый фокус; записать условия и
      результаты браузерной проверки.
- [ ] Выполнить применимые итоговые проверки по `verification.md`, review
      diff и handoff с командами, результатами и ограничениями.

## Acceptance

- [x] Панель, навигация и контакты соответствуют описанию и образцу; все
      содержимое доступно при ограниченной высоте и увеличенном тексте.
- [x] Пункты используют шрифт текущей темы, согласованный с десктопной
      навигацией; переключение темы сохраняет читаемость и контраст.
- [x] Адрес ведет к контактам, телефон использует `tel:`, а иконки и текст
      доступны с клавиатуры и имеют корректные доступные названия.
- [x] Открытие, закрытие, Escape, фокус, навигация и адаптивное поведение
      работают без регрессий; проверки и их результаты записаны в Handoff.

## Handoff

The content-sized panel uses shared address and phone components, scrolls on
short screens, and reveals below the header. Contact focus rings use the panel
text color, and compact contact links participate in keyboard Tab order.
Chromium visual review at 375 x 800: `output/playwright/menu-353.png`.
Long synthetic contacts and 200% text size at 320 x 360 passed in Chromium,
Firefox, and WebKit. Text sizing is not browser zoom; actual browser zoom remains
unverified. Focus, Escape, navigation, short viewport, and both theme colors
were exercised in all three engines in focused runs.

`pnpm format`, `pnpm lint`, and `pnpm check` passed. Focused component tests:
15 passed for contacts and dialog, and 4 passed after contact test updates.
`pnpm verify`: 204 test files and 1117 tests passed; coverage thresholds passed
(overall 93.19%); build and quality checks passed for 39 routes. The browser
matrix emitted results for all 672 cases, but its teardown hung and was stopped.
The saved `output/verify-353-rerun.log` records 414 passes, 250 failures, and
8 skips. All 222 Firefox failure contexts report `Target crashed` creating a
page. Chromium and WebKit had 14 failures each; focused Chromium reproductions
include business solution card height 706.56px against 700px and offer carousel
arrow color differing from its expectation. The full gate remains failed.

An earlier coverage run had three timeouts under concurrent load; all 13 tests
in those files passed separately and the subsequent coverage run passed. The
active task index was updated. Final review, successful full verification and
actual browser zoom remain open; archived at the user's request. No delegation;
actual model and reasoning effort are not exposed by the runtime.


Follow-up: scoped desktop contact and theme selectors to `.header-layout`
because the new menu renders a second copy of the shared contacts. Focused
Chromium and Firefox runs passed all six affected scenarios; WebKit passed five
and the sixth passed separately after a timeout under parallel load. A direct
`tel:` close/navigation component test passed (12 dialog tests total).
`pnpm format`, `pnpm lint`, `pnpm check` and `git diff --check` passed after
these changes. The prior matrix predates these test corrections. Actual browser
zoom is still unverified; unrelated business-solution and offer-carousel
failures remain reproducible and block a passing full gate.


With user authorization, reduced the business carousel row gap to fit the
700px viewport and corrected the offer carousel minimum height for enlarged
text and its mobile height by 1px. Updated stale browser expectations for the
current offer design and tested touch selection after dismissing cookie consent.
Focused Chromium: all 22 business and offer scenarios passed; four Firefox
scenarios passed before the user requested that tests stop. The 66-case run was
interrupted by request, so it is not a passing gate. An earlier three-scenario
Chromium run reported all passed but required stopping its stuck test server.
No full verification was rerun after these changes. Actual browser zoom remains
unverified. Final gate and review remain open; archived at the user's request.
