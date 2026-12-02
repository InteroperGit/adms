# 345 - Собственные foundation-токены вместо DaisyUI

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Статус:** выполнено.

## Scope

- Перенести семантические цвета, радиусы, тени и no-JS fallback из DaisyUI в first-party CSS.
- Сохранить светлую/тёмную темы, сохранение выбора и контраст.
- Не удалять DaisyUI до завершения задач 346 и 347.

## Execution

- [x] Обновить `src/styles/tokens.css`, `src/styles/themes.css` и foundations.
- [x] Добавить проверки обеих тем, no-JS и CSS output.
- [x] Выполнить `pnpm format`, `pnpm check`, `pnpm verify:css`.

## Acceptance

- [x] Все потребители получают эквивалентные semantic tokens без plugin-owned variables.
- [x] Keyboard, contrast, responsive и no-JS поведение сохранено.

## Handoff

Зависит от инвентаризации 295. Foundation-токены переведены на first-party CSS; DaisyUI plugin оставлен для следующих задач 346–347.

Проверки: `pnpm format`, `pnpm check` (539 файлов, 0 ошибок/предупреждений/подсказок), `pnpm verify:css`, Chromium theme/no-JS/preferences — 16/16.
