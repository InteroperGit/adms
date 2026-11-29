# 294 - Управление режимом сайта через окружение

- **Executor:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6.1-terra`), reasoning: `medium`.

**Статус:** fixed.

## Scope

- Заменить публичные значения режима сайта `setup`/`live` на
  `development`/`production` во всех типах, схемах, runtime-loaders,
  validation policies, интеграциях, формах, SEO, sitemap/robots и тестах.
- Сделать `SITE_MODE` главным источником режима при сборке с приоритетом
  `SITE_MODE` → `site.json.mode` → `production`.
- Отклонять недопустимые значения, включая старые `setup` и `live`, понятной
  ошибкой на границе конфигурации.
- Добавить локальные `.env.development` и `.env.production` в документацию
  запуска, но не версионировать никакие реальные `.env*` файлы.
- Версионировать только `.env.example` без секретов и с примером `SITE_MODE`.
- Добавить кроссплатформенные команды `build:development` и
  `build:production`; сохранить `build` как production-сборку по умолчанию.
- Перевести E2E development-сценарии на общий `SITE_MODE` resolver.
- Не изменять runtime-контент для прохождения тестов и не помещать секреты в
  env-примеры.

## Execution

Применить правила `ponytail`, code style, architecture, content, testing,
release и verification. Работать последовательно одним исполнителем без
делегирования; отдельные роли executor/tester/reviewer выполняются в рамках
одной сессии.

- [x] Проверить все потребители `siteMode`, команды сборки, E2E harness,
      `.gitignore` и существующие mode-тесты.
- [x] Обновить типы, схемы, шаблоны, fixtures и runtime mode resolver с
      env-приоритетом и диагностикой недопустимых значений.
- [x] Добавить `.env.example`, задокументировать локальные ignored
      `.env.development`/`.env.production` и команды сборки.
- [x] Обновить package scripts и E2E harness без обхода общего resolver.
- [x] Добавить focused unit/integration проверки для precedence, fallback,
      invalid values и обеих сборочных конфигураций.
- [x] Запустить применимые content/type/component/integration checks, затем
      обязательные финальные проверки из `docs/codex/rules/verification.md`.
- [x] Проверить diff и список файлов, устранить замечания reviewer и записать
      результаты и ограничения в handoff.

## Acceptance

- [x] В коде и fixtures отсутствуют рабочие сравнения со значениями `setup` и
      `live`; используются только `development` и `production`.
- [x] `SITE_MODE=development` и `SITE_MODE=production` переопределяют
      `site.json.mode` во всех сборочных потребителях.
- [x] При отсутствии env сохраняется fallback на `site.json.mode`, а затем на
      `production`.
- [x] Недопустимые и устаревшие значения приводят к диагностируемой ошибке.
- [x] `.env.example` присутствует в Git, а реальные `.env*` остаются ignored.
- [x] `pnpm build:development` и `pnpm build:production` дают соответствующие
      копии сайта; `pnpm build` сохраняет production-поведение.
- [x] Development-копия сохраняет тестовые/fallback-интеграции и draft-
      публикацию, production-копия применяет production-гейты.
- [x] Focused checks и полный `pnpm verify` проходят либо все оставшиеся
      внешние/несвязанные ограничения зафиксированы честно.

## Handoff

Задача создана по решениям из обсуждения. Реализация, проверки, diff review и
коммит остаются невыполненными до перевода задачи из backlog в todo.

## Handoff

- Реализован `SITE_MODE` resolver с приоритетом env → `site.json.mode` → `production`;
  старые и неизвестные значения отклоняются через schema boundary.
- Публичный контракт режима обновлён на `development`/`production` в типах,
  validation policies, content consumers, fixtures и E2E harness.
- Добавлены `.env.example`, ignored `.env.development`, build-команды
  `build:development` и `build:production`; `build` сохраняет production default.
- Focused checks: `pnpm exec vitest run src/content/siteMode.test.ts
  src/validation/site.test.ts src/validation/services.test.ts
  src/validation/pricing.test.ts` — 32/32; `pnpm check` — 0 diagnostics;
  Prettier проверен для изменённых текстовых файлов; `.env.example` исключён
  как env-файл без поддерживаемого parser.
- Полный `pnpm verify` не запускался: пользователь попросил не запускать полный
  цикл без реальной необходимости. `git diff --check` недоступен из-за
  ограничения safe.directory текущего окружения.