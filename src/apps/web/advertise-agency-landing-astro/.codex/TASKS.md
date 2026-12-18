# Codex Task Handoff

Updated: 2026-12-18

`.codex/TASKS.md` summarizes current state; task files hold detailed scope and
verification.

## Active tasks

- [427. Перевести Project.id на читаемые строки](../docs/codex/tasks/todo/427-readable-project-ids.md).
  Todo. Миграция и проверки выполнены; до выпуска сверить историю URL и приёмник заявок.

- [420. Исправить статическую пагинацию и runtime каталога проектов](../docs/codex/tasks/todo/420-projects-catalog-pagination.md).
  Todo. Осталось разрешить сохранение query/hash без JS для статических ссылок.

## Deferred tasks

- [428. Удалить демо-функционал контент-блоков](../docs/codex/tasks/backlog/428-remove-content-block-demo-status.md).
  Backlog. Удалить демо-логику и перевести прежние демо-блоки в черновики.

- [425. Унифицировать статус публикации проектов и услуг](../docs/codex/tasks/backlog/425-project-publication-status.md).
  Backlog. Общий статус и показ черновиков проектов только в development.

## Recent completed work

- [426. Перевести Project с content на article](../docs/codex/tasks/fixed/2026/12/18/426-project-content-to-article.md).
  Fixed. `Project.article` внедрён во все loaders, consumers, fixtures и тесты;
  `pnpm verify` прошёл.

- [424. Service card data](../docs/codex/tasks/fixed/2026/12/16/424-service-card-data.md).
  Archived at user request; template validation and `pnpm verify` remain open.

- [423. Унифицировать статусы публикации услуг](../docs/codex/tasks/fixed/2026/12/16/423-service-publication-status.md).
  Перенесена по указанию пользователя; полная проверка остаётся незакрытой.

## Task index

- [Active tasks](../docs/codex/tasks/todo/)
- [Deferred tasks](../docs/codex/tasks/backlog/)
- [Completed tasks](../docs/codex/tasks/fixed/) use `YYYY/MM/DD/`.
- [Project rules](../AGENTS.md) and [workflow](../docs/codex/rules/workflow.md)
