# Общие компоненты бренда и контактов

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived at user request; verification deferred)

## Scope

- Вынести `HeaderBrand` в общий `site-shell/branding/Brand.astro` и
  использовать его в шапке и футере, сохранив текущий вид обоих мест.
- Поддержать варианты `header` и `footer`, передавая нужный размер в `Logo`.
- Вынести `HeaderAddress` и `HeaderCall` в `site-shell/contacts/` как общие
  компоненты адреса и телефона, пригодные для мобильного меню.
- Поддержать стандартный и компактный варианты контактов; стандартный — по
  умолчанию. Сохранить адаптивный вид существующей шапки.
- Передать размещение, отступы и управление видимостью контейнеру; компактный
  вариант должен быть доступен на мобильной ширине, в том числе внутри меню.
- Сохранить текущие назначения ссылок, доступные названия, видимый фокус,
  обработку длинных значений и существующие цвета и размеры бренда.
- Оставить `ContactInfo` отдельным компонентом; добавление контактов в само
  мобильное меню не входит в задачу.

## Execution

- [ ] Прочитать применимые правила, `astro-best-practices` и `ponytail`;
      проверить актуальное состояние компонентов и зависимых тестов.
- [ ] Выполнить переносы и обновить шапку, футер, стили и затронутые тесты.
- [ ] Проверить оба варианта контактов, включая компактный на мобильной ширине,
      длинные значения, ссылки, доступные названия и клавиатурный фокус.
- [ ] Проверить шапку и футер на мобильной, планшетной и десктопной ширине,
      включая темы и отсутствие нежелательных визуальных изменений.
- [ ] Запустить форматирование, целевые тесты и применимые итоговые проверки
      согласно `docs/codex/rules/verification.md`.
- [ ] Выполнить review изменений и записать команды, результаты и ограничения.

## Acceptance

- [ ] Шапка и футер используют общий компонент бренда и сохраняют свой вид.
- [ ] Общие компоненты адреса и телефона работают в стандартном и компактном
      вариантах независимо от видимости компонентов шапки.
- [ ] Существующая шапка сохраняет адаптивное поведение и доступность.
- [ ] Проверки и браузерная проверка выполнены, результаты записаны в handoff.

## Handoff

Archived on 2026-12-02 at the user's request. Full verification and browser
acceptance for task 317 are deferred to subsequent tasks. Unchecked criteria
remain unverified and are not claimed as complete.

The shared brand, address and phone components were implemented. Formatting,
`pnpm.cmd check`, `pnpm.cmd verify:css` and focused component tests passed.
A footer test initially failed due to a missing class; it passed after the fix.
The subsequent action-rail fixes passed their component tests and two focused
Chromium scenarios. Full `pnpm verify` and task 317 visual acceptance were not
run. No delegation was used.

`.codex/TASKS.md` could not be updated because the directory is read-only in
this session. No references to task 317 were found there.
