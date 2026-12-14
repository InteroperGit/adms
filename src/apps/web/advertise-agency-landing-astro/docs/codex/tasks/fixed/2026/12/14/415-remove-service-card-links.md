# 415. Удалить ссылки со всей карточки услуги

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Status:** fixed

## Scope

- Удалить возможность использовать всю `ServicePromoCard` как ссылку.
- Удалить `href?: string` из `ServiceCatalogItem`, `ServicePromoCardProps` и
  `ServicePromoCardContent`.
- Удалить из компонентов, схем, контента, шаблонов и фикстур связанный
  `cardStyle: "link"` и тип `CardStyle`, если они больше не имеют поведения.
- Оставить переходы только через явный `action: { label, href }` и ссылки
  тегов.
- Сохранить `Service.href` в каталоге услуг для генерации страниц
  `/services/[id]`; это не ссылка поверхности карточки.
- Обновить задачу 414 и все затронутые контракты, адаптеры и тесты.

## Execution

- Делегирование не требуется; один исполнитель выполняет реализацию, проверки
  и приёмку последовательно.
- [x] Прочитать применимые правила, проверить текущие контракты и перечислить
  все использования ссылки карточки.
- [x] Удалить `href` карточки, `cardStyle: "link"` и мёртвые пропы из типов,
  схем, компонентов, адаптеров и данных.
- [x] Сохранить генерацию маршрутов услуг через `Service.href` и явные
  действия карточек.
- [x] Обновить компонентные тесты, schema-тесты и type-contract fixtures.
- [x] Выполнить `pnpm format` перед проверками.
- [x] Запустить только связанные тесты, `pnpm test:types`, `pnpm check`,
  `pnpm.cmd test:content-catalog` и `git diff --check`.
- [x] Проверить поиском отсутствие API ссылки карточки и значения
  `cardStyle: "link"` в затронутых исходниках, данных и тестах.
- [x] Провести ревью diff и записать результаты и ограничения в Handoff.

## Acceptance

- [x] `ServicePromoCard` всегда рендерит карточку как обычный `article` без
  полноразмерной ссылки на заголовке или поверхности.
- [x] `ServiceCatalogItem` не содержит `href`, а каталог не передаёт ссылку
  карточки в компонент.
- [x] `cardStyle` и значение `"link"` полностью удалены из сервисного API,
  если после изменения не осталось другого поведения для этого поля.
- [x] Явные `action` и ссылки тегов сохраняют свои URL, подписи, фокус и
  клавиатурный порядок.
- [x] Маршруты `/services/[id]` продолжают строиться из `Service.href`.
- [x] Все связанные проверки проходят; полный набор тестов не запускается,
  если пользователь сохраняет ограничение на проверки только изменений.

## Handoff

Implemented service card link removal across types, schemas, components, content and fixtures. Preserved Service.href for dynamic routes and explicit action links. Verification passed: pnpm format, pnpm format:check, pnpm test:types, pnpm check, pnpm test:content-catalog, and focused Vitest (45 tests). git diff --check was unavailable because Git ownership is restricted in the sandbox.
