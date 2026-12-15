# Codex Task Handoff

Updated: 2026-12-16

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

- [420. Исправить статическую пагинацию и runtime каталога проектов](../docs/codex/tasks/todo/420-projects-catalog-pagination.md).
  Todo. Осталось разрешить сохранение query/hash без JS для статических ссылок.

- [416. Отделить контракт контента страницы услуг от view-модели](../docs/codex/tasks/todo/416-separate-services-page-content-contract.md).
  Todo. Отделить `ServicesPageCardContent` от настроек компонента.

- [413. Страница «Услуги»](../docs/codex/tasks/todo/413-services-page.md).
  Todo. ТЗ на каталог `/services/` по макету с общими карточками.

- [412. Централизовать контакты и параметры в OrderForm](../docs/codex/tasks/todo/412-centralize-order-form-contacts.md).
  Todo. Централизовать общие поля и disclosure параметров в OrderForm.

## Deferred tasks

- [415. Удалить ссылки со всей карточки услуги](../docs/codex/tasks/backlog/415-remove-service-card-links.md).
  Backlog. Удалить `href` карточки и связанный `cardStyle: "link"`, сохранив
  явные действия и маршруты каталога.

- [414. Унифицировать сетку карточек услуг](../docs/codex/tasks/todo/414-unify-services-card-grid.md).
  Todo. Объединить сетку страницы услуг и секции главной в
  `ServicesCatalog`.


## Recent completed work
- [422. Migrate service articles to MDX](../docs/codex/tasks/fixed/2026/12/16/422-migrate-services-to-mdx.md).
  Fixed at user request; full verify remains incomplete after WebKit timeouts.

- [419. Перенести стиль ссылки карточки в action](../docs/codex/tasks/fixed/2026/12/15/419-service-card-action-style.md).
  Fixed. Стиль и доступное имя ссылки заданы в action.


- [418. Устранить ошибки браузерных проверок](../docs/codex/tasks/fixed/2026/12/14/418-resolve-browser-test-failures.md).
  Fixed. Исправлены девять сценариев; полный `pnpm verify` прошёл.

- [417. Брать содержимое карточек услуг из cards](../docs/codex/tasks/fixed/2026/12/14/417-service-card-content.md).
  Fixed. Service section cards use their own content.

- [408. Требовать email или телефон в заявке](../docs/codex/tasks/fixed/2026/12/13/408-inquiry-contact-method.md).
  Fixed по прямому указанию пользователя без дополнительного запуска тестов.
  В карточке сохранены известные результаты проверок и незакрытые пункты.

## Task index

- [Active tasks](../docs/codex/tasks/todo/)
- [Deferred tasks](../docs/codex/tasks/backlog/)
- [Completed tasks](../docs/codex/tasks/fixed/) use `YYYY/MM/DD/`.
- [Project rules](../AGENTS.md) and [workflow](../docs/codex/rules/workflow.md)
