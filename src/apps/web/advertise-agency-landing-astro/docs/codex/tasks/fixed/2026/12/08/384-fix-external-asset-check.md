# 384 — Исправить и перенести проверку внешних ресурсов

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (по запросу пользователя, проверки не завершены)

Список входов содержит старые lists/ и sections/, а dist читается целиком.

## Scope

- Перенести проверку в scripts/checks/ и сверить входы с contentPaths и
  manifest.
- Читать только текстовые артефакты, участвующие в поиске URL, за один обход.
- Сохранить исключения, проверку типов ответа, тайм-аут и код завершения.

## Execution

- [x] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [x] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: package.json, scripts/README.md,
      src/content/loaders/contentPaths.mjs, data/templates/manifest.json.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

### Failure subtasks

- [x] Fix `verify:external` failing with `ENOENT` for a manifest starter article.
- [x] Fix lint failure for an unbraced `if` in the initial path fix.
- [x] Update `.codex/TASKS.md`; completed with elevated filesystem access.
- [x] Resolve external check failure: Wikimedia file-description page returns HTML for a `.jpg` URL.
- [ ] Resolve external check failure: `https://t.me/` timed out.
- [ ] Resolve external check failure: `https://example.com/project-2-data` could not be fetched.
- [x] Investigate `services.test.ts`: development visibility test timed out during coverage; passed separately.
- [x] Investigate `pricing.test.ts`: development-mode pricing test timed out during coverage; passed separately.
- [ ] Complete `pnpm verify`: browser tests stopped at the user's request.
- [ ] Investigate Firefox failures: `browserContext.newPage` crashes in the sandbox.

## Acceptance

- [ ] Проверка работает с текущей структурой контента и пропускает бинарные
      файлы.
- [x] Синтетическая проверка покрывает корректный ресурс, ошибку ответа и
      неверный MIME-тип.

## Входные файлы

- `scripts/checks/verifyExternalAssets.mjs`

Объём исходных скриптов: 130 строк. Порядок чтения и лимит контекста указаны в
[плане](../../../../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- Проверить синтетическую сборку и локальный HTTP-сервер
- pnpm verify:external после сборки при доступной сети

## Handoff

Реализация: скрипт перенесён в `scripts/checks/`, входы JSON определяются
manifest и `contentPaths`, бинарные файлы сборки пропускаются. Обновлены
`package.json` и `scripts/README.md`. Starter MDX в manifest описывают шаблоны,
а не обязательные файлы рабочего контента; опубликованные статьи проверяются
через HTML сборки.

Проверки: `pnpm.cmd build` успешно; `node --test
scripts/checks/verifyExternalAssets.test.mjs` — 4 теста успешно, включая
локальный HTTP-сервер и бинарный файл. `pnpm.cmd verify:external` дошёл до
сетевых запросов и обнаружил три ошибки, перечисленные выше. Индекс
`.codex/TASKS.md` обновлён с повышенными правами. Первый `pnpm.cmd verify` остановился на
двух тайм-аутах покрытия: 1216 тестов прошли, два упали. Повторный отдельный
запуск обоих файлов прошёл (11 тестов). Повторный прогон с
`VITEST_MAX_WORKERS=4` прошёл все 1218 тестов и пороги покрытия. Сборка и
`verify:quality` прошли. Chromium прошёл, кроме двух предусмотренных пропусков.
Firefox падал при создании страницы в песочнице. Вне песочницы страница открылась.
Браузерный прогон остановлен по запросу пользователя; WebKit не запускался.
После исправления MIME
повторный `verify:external` подтвердил страницу Wikimedia и выявил два сетевых
сбоя: тайм-аут `t.me` и ошибку DNS для `example.com`.

Синтетическая сборка Playwright проверена: 29 текстовых файлов обработаны.
Задача перенесена в fixed по запросу пользователя с незакрытыми пунктами выше.
