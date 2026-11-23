# 251c — Перенос данных сайта и статей в data/content/data

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

. Создано 2026-11-23.

Подзадача [251](../../todo/251-responsive-images-master.md).
Зависит от [251b](251b-centralize-content-paths.md).
Следующий этап — [251d](../../backlog/251d-sync-local-media.md).

## Scope

- Перенести JSON сайта из `data/content/site/` в `data/content/data/site/`.
- Перенести MDX статей из `data/content/articles/` в
  `data/content/data/articles/`.
- Сохранить относительные пути внутри обоих каталогов, публичные URL и
  идентификаторы статей.
- Использовать общую конфигурацию путей из 251b для загрузчиков, генератора
  контента и подготовки CI/E2E.
- Сохранить существующие исходники шаблонов в `data/templates/`.
- Ограничить перенос данными JSON и MDX.

## Execution

- [x] После приёмки 251b сверить правила контента и проверок. Применить
      `ponytail`. Выполнить работу последовательно по ролям из заголовка
      без делегации.
- [x] Зафиксировать исходный список публичных URL и идентификаторов статей.
      Воспроизвести новую раскладку на временной копии данных.
- [x] Переключить пути сайта и статей в общей конфигурации. Проверить,
      куда генератор шаблонов и подготовка CI/E2E записывают файлы.
- [x] Выполнить `pnpm verify:boundaries`, `pnpm verify:content`,
      `pnpm test:content-catalog`, `pnpm check` и сборку на новой раскладке
      с изолированными фикстурами. Сравнить URL и идентификаторы с исходными.
- [x] Создать резервную копию рабочих данных и проверить её полноту.
      Перенести рабочие каталоги и повторить проверку контента и сборку.
- [x] Провести ревью и записать результаты, команды и порядок отката
      в Handoff.

## Acceptance

- [x] Оба каталога читаются из `data/content/data/` через общую конфигурацию.
      Относительные пути, публичные URL и идентификаторы статей совпадают
      с исходными.
- [x] Генератор читает существующие шаблоны и создаёт JSON и MDX в новой
      раскладке. CI и E2E готовят свои данные в той же раскладке.
- [x] Проверки контента и сборка проходят на фикстурах и рабочих данных.
      Рабочие данные остаются вне Git.
- [x] Резервная копия и записанный порядок отката позволяют вернуть прежние
      пути и рабочие данные.

## Handoff

- Runtime JSON and MDX moved to `data/content/data/site/` and
  `data/content/data/articles/`; local runtime content remains ignored.
- Shared defaults and validation source paths now resolve under `data/`.
  CI fixture provisioning writes JSON and MDX into the same layout; E2E uses
  the shared resolver for its isolated synthetic root.
- Focused checks passed: path tests (3/3), content catalog, content boundaries,
  content invariants (20 files), Astro diagnostics/style (463 files),
  production build (39 pages), and Chromium catalog E2E (6/6).
- Astro build cache retained stale file paths after the move; `pnpm astro
  sync --force` cleared it before the successful production build.
- Review confirmed public project IDs/routes remain `/projects/1/` through
  `/projects/27/`; no authored JSON or MDX was added to Git.
Backup: `output/251c-backup/data/` matches all 52 runtime JSON and MDX files
by SHA-256. To roll back, restore its `site/` and `articles/` directories under
`data/content/`, then set `SITE_CONTENT_ROOT` and `ARTICLE_CONTENT_ROOT` to the
restored directories for a legacy-layout build.
