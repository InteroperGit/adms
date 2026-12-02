# 321 — Навигация, контакты и подсказки

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: fixed по запросу пользователя; полная проверка не выполнялась.

## Scope

- `src/components/navigation/DesktopNavigation.astro`
- `src/components/navigation/NavLinks.astro`
- `src/components/site-shell/header/ContactMenu.astro`
- `src/components/site-shell/preferences/Settings.astro`
- `src/components/ui/Tooltip.astro`
- `src/components/site-shell/actionRail/`
- `src/components/sections/about/AboutIntroduction.astro`

## Execution

Роли выполняются последовательно. Для правок применить `ponytail` и
`astro-best-practices`.

- [x] Оставить раскладку десктопного меню в `DesktopNavigation`, а оформление его ссылок перенести в `NavLinks`.
- [x] Перенести `:focus-visible` десктопных ссылок в `NavLinks`, сохранив видимое состояние при навигации клавиатурой.
- [x] Вынести одинаковый селектор скрытия подсказки из `ContactMenu` и `Settings` в явный режим `Tooltip`.
- [x] Подключить режим `Tooltip` в меню контактов и настройках, убрав локальные переопределения псевдоэлемента.
- [x] Заменить селекторы ссылок в `[data-contact-options]` классом варианта пункта контактов.
- [x] Объединить повторные декларации тёмной темы для `.action-rail-restore`.
- [x] Собрать стили точек набора и их ключевые кадры возле `.action-rail-chat-typing`.
- [x] Ограничить правило reduced motion точек селектором индикатора набора, сохранив отдельное правило для остальных анимаций панели.
- [x] Применять оформление `.opening-actions` через класс самих ссылок в `AboutIntroduction`.
- [x] Разделить мобильную и десктопную навигацию, передав данные иконок через пункты меню.
- [x] Перенести панель в `site-shell/actionRail` и вынести её действия в отдельные компоненты.

## Acceptance

- [ ] Навигация, подсказки и пункты контактов сохраняют оформление и видимый фокус. Панель сохраняет цвета в обеих темах и неподвижный индикатор при reduced motion.

## Handoff

Navigation, tooltips, contact actions and rail styles were changed.
Mobile navigation now uses a separate component and optional icon data.
Existing runtime menu entries were updated with icons; older entries use
a generic link icon.

The rail now composes separate call, collapse, restore and scroll-to-top
components; chat is independent in the layout. The phone and reminder
interval are passed to the call component.

Format, lint, boundaries, CSS, content, Astro diagnostics, type contracts
and focused component tests passed during the earlier implementation. After
the rail refactor, format, lint, CSS, Astro diagnostics and all eight focused
rail component tests passed. Two Chromium scenarios passed for mobile,
tablet and desktop rail visibility and collapse, including reduced motion
on mobile. Other browsers and visual acceptance in both themes remain open.
The full verification was stopped at the user's request during coverage;
the complete suite was not rerun. Archived at the user's request with the
remaining acceptance item unchecked.
