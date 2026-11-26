# 289 - Consolidate style checks in ESLint

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

**Status:** todo; created 2026-11-26 from the command and script inventory
review.

**Goal:** убрать отдельный скрипт и команду для проверки длины строк, потому
что форматирование уже принадлежит Prettier, а проверки качества кода — ESLint.
Правило ограничения длины строк должно быть выражено средствами ESLint без
сохранения отдельного одноцелевого Node-скрипта.

## Scope

- Перенести требование максимальной длины строки в конфигурацию ESLint с
  лимитом 80 символов, сохранив ошибку при нарушении правила.
- Удалить `scripts/checkCodeStyle.mjs` и команду `check:style` из
  `package.json`.
- Изменить `check` так, чтобы он запускал `astro check` и не вызывал удалённый
  скрипт.
- Обновить `docs/codex/rules/code-style.md` и `scripts/README.md`, чтобы они
  описывали ESLint как владельца проверки длины строк.
- Сохранить ответственность Prettier за форматирование и не добавлять новые
  зависимости, парсеры или плагины без необходимости.
- Уточнить в реализации, какие типы файлов реально проверяются ESLint; не
  заявлять покрытие JSON, CSS или MDX, если текущая конфигурация их не
  анализирует.
- Не изменять назначение остальных команд из инвентаризационной таблицы ниже.

## Execution

- [x] Прочитать `AGENTS.md`, workflow, code-style и verification rules.
- [x] Проверить текущие правила ESLint, Prettier и список файлов, который
      анализирует `eslint .`.
- [x] Добавить ESLint-правило максимальной длины строки с лимитом 80 и
      согласовать его с Astro/TypeScript-конфигурацией.
- [x] Удалить `checkCodeStyle.mjs`, `check:style` и вызов скрипта из `check`.
- [x] Обновить документацию и удалить устаревшие ссылки на `check:style`.
- [x] Выполнить сфокусированные `format:check`, `lint` и `check`.
- [x] Выполнить обязательные финальные проверки согласно
      `docs/codex/rules/verification.md` либо честно зафиксировать внешние
      pre-existing failures.
- [x] Проверить полный diff и убедиться, что таблица ниже остаётся описанием,
      а не скрытым требованием к удалению остальных команд.

## Acceptance

- [x] Нарушение лимита 80 символов в файле, который обрабатывает ESLint,
      приводит к ошибке `pnpm lint`.
- [x] `pnpm format:check`, `pnpm lint` и `pnpm check` проходят после изменений
      или их исходные независимые сбои записаны в handoff.
- [x] В `package.json` нет `check:style` и вызова `checkCodeStyle.mjs`.
- [x] `scripts/checkCodeStyle.mjs` удалён, если его отсутствие не нарушает
      другие активные сценарии.
- [x] Документация не утверждает, что ESLint проверяет типы файлов, которые
      фактически исключены из ESLint.
- [x] Ни одна команда из справочной таблицы не удалена без отдельного
      подтверждения актуальности и влияния на CI, release или локальные
      сценарии.

## Handoff

- Текущий `checkCodeStyle.mjs` проверяет изменённые и неотслеживаемые файлы с
  расширениями `.astro`, `.css`, `.js`, `.json`, `.mdx`, `.mjs`, `.ts` и `.tsx`.
- Текущий ESLint-конфиг не содержит `max-len`; решение должно добавить это
  правило или явно зафиксировать выбранную ESLint-альтернативу.
- Prettier имеет `printWidth: 80`, но `printWidth` не является жёсткой
  проверкой длины каждой строки.
- `scripts/migrateSiteData.mjs` не имеет активных ссылок в коде, конфигурации
  или CI; его удаление вынесено за пределы этой задачи и требует отдельной
  проверки Git-истории.

## Инвентаризация команд и скриптов

Таблица сохранена для последующей корректировки владельцем задачи.

| Команда | Краткое назначение | Возможная оптимизация | Предложение по удалению |
|---|---|---|---|
| `astro` | Доступ к CLI Astro через pnpm. | Оставить для управления dev-сервером и CLI. | Не удалять. |
| `build` | Подготовка изображений и production-сборка Astro. | Сохранить подготовку изображений частью build. | Не удалять. |
| `check` | `astro check` и проверка длины изменённых строк. | После этой задачи оставить только `astro check`; длину передать ESLint. | Не удалять, изменить. |
| `check:style` | Отдельная проверка длины строк. | Перенести проверку в ESLint. | Удалить. |
| `clean:temp` | Предпросмотр очистки временных каталогов. | Сохранить безопасный preview-режим. | Не удалять. |
| `clean:temp:apply` | Удаление стандартных временных каталогов. | Оставить явный суффикс `apply`. | Не удалять. |
| `clean:temp:output` | Предпросмотр очистки с каталогом `output/`. | Оставить отдельный расширенный режим. | Не удалять. |
| `clean:temp:output:apply` | Очистка стандартных каталогов и `output/`. | Не менять защитный сценарий. | Не удалять. |
| `dev` | Подготовка изображений и dev-сервер Astro. | Не усложнять проверкой актуальности изображений. | Не удалять. |
| `format` | Запись форматирования Prettier. | Оставить широкую команду явной. | Не удалять. |
| `format:check` | Проверка форматирования без записи. | Без изменений. | Не удалять. |
| `generate:content` | Генерация стартового runtime-контента из шаблонов. | Держать рядом с тестом генератора. | Не удалять. |
| `lint` | ESLint с запретом предупреждений. | Добавить правило длины строк. | Не удалять. |
| `lint:fix` | ESLint с автоматическим исправлением. | Не объединять с обычным lint. | Не удалять. |
| `prepare:images` | Подготовка runtime-медиа для Astro. | Сохранить общий reusable helper. | Не удалять. |
| `preview` | Просмотр собранного сайта через Astro. | Без изменений. | Не удалять. |
| `test` | Полный Vitest без coverage. | Сравнить с coverage-прогоном в CI. | Не удалять без отдельного решения. |
| `test:clean-temp` | Тесты безопасной очистки временных файлов. | При необходимости добавить в CI. | Не удалять. |
| `test:components` | Component-тесты `src/components` и legacy-пути. | Убрать legacy-путь после завершения миграции. | Не удалять пока. |
| `test:content-blocks` | Проверка content-block fixtures и MDX. | Оставить отдельным content gate. | Не удалять. |
| `test:content-catalog` | Проверка генерации каталога и CI fixtures. | Сохранять парой с `generate:content`. | Не удалять. |
| `test:coverage` | Полный Vitest с coverage. | Сохранять перед `verify:coverage`. | Не удалять. |
| `test:e2e` | Playwright во всех настроенных браузерах. | Без изменений. | Не удалять. |
| `test:e2e:ui` | Интерактивный Playwright UI mode. | Можно заменить передачей `--ui` основной команде. | Кандидат на удаление только как alias. |
| `test:integration` | Vitest integration suite. | Оставить сфокусированный селектор. | Не удалять. |
| `test:publication-policy` | Проверка политики публикации JSON/MDX. | Перед консолидацией сравнить assertions с Vitest. | Не удалять. |
| `test:types` | TypeScript type-contract fixtures без emit. | Без изменений. | Не удалять. |
| `test:unit` | Colocated unit-тесты validation/content/scripts/server. | Оставить отдельный быстрый селектор. | Не удалять. |
| `test:watch` | Vitest в watch-режиме. | Без изменений. | Не удалять. |
| `verify:boundaries` | Проверка границ runtime-контента и шаблонов. | Без изменений. | Не удалять. |
| `verify:component-tests` | Запрет legacy-размещения component-тестов. | Удалить после завершения миграции. | Не удалять до миграции. |
| `verify:content` | Проверка инвариантов runtime JSON. | Без изменений. | Не удалять. |
| `verify:coverage` | Проверка порогов покрытия. | Без изменений. | Не удалять. |
| `verify:external` | Проверка внешних медиа и стилей. | Привязать к release workflow при наличии. | Не удалять. |
| `verify:quality` | Проверка собранного HTML и базовой доступности. | Сохранять после `build`. | Не удалять. |
| `verify:release` | Проверка production URL и SEO metadata. | Подключить к release workflow. | Не удалять. |

### Скрипты вне `package.json`

- `scripts/migrateSiteData.mjs` не имеет активных ссылок в коде,
  конфигурации или CI. Это кандидат на отдельное удаление после проверки
  Git-истории и миграционных артефактов.
- `scripts/prepareCiContent.mjs` запускается напрямую в CI и импортируется
  `testContentCatalog.mjs`; сохранять.
- `scripts/e2eServer.mjs` и `scripts/e2eConfig.mjs` запускаются через
  Playwright config; отсутствие package-команд для них нормально.
- `scripts/README.md` описывает поддерживаемые скрипты; мигратор в список не
  включён.

## Out of scope candidates

- Удаление `scripts/migrateSiteData.mjs`.
- Удаление `test:e2e:ui`.
- Объединение `test` и `test:coverage` в CI.
- Изменение назначения content, release, E2E или cleanup-команд.


## Handoff

Implemented by the primary agent using the planned Luna routing. ESLint now owns the 80-column check for linted source files, while Prettier remains the formatter. Removed the dedicated script and command, and updated active documentation.

Verification: pnpm.cmd format:check, pnpm.cmd lint, and pnpm.cmd check passed. PowerShell pnpm was unavailable because its unsigned shim was blocked by execution policy; equivalent pnpm.cmd commands were used.

