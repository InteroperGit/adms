# 377 — Сгруппировать запуск сборки и dev-сервера

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: todo

Пути к prepareImages зашиты в обеих обёртках запуска.

При запуске `pnpm run dev --port 4340 --host` сервер слушает только loopback.
`devMode.mjs` запускает Astro с фиксированными аргументами и отбрасывает
`--port 4340 --host`.

## Scope

- buildMode, devMode, prepareImages и colocated-тест в scripts/build-tools/.
- Обе обёртки находят соседний prepareImages относительно своего модуля.
- Сохраняются режимы сборки, обработка ошибок и команда остановки dev.
- Передавать аргументы запуска dev-сервера из pnpm в Astro.

## Execution

- [ ] Прочитать правила по затронутому сценарию и входные файлы ниже.
- [ ] Применить ponytail при реализации. Выполнить роли последовательно. При
      передаче шага записать модель и фактический результат в Handoff.
- [ ] Внести изменение в пределах Scope. Проверить вызовы и документацию. Точки
      проверки: package.json, scripts/README.md.
- [ ] Выполнить применимые проверки из правил верификации и целевые проверки.
- [ ] Просмотреть diff и записать файлы, команды и результаты в Handoff.

## Acceptance

- [ ] Обе сборки завершаются через существующие команды.
- [ ] Dev запускается и останавливается штатной командой. Проверку выполнять на
      свободном порту.
- [ ] `pnpm run dev --port 4340 --host` слушает порт 4340 на всех интерфейсах.

## Входные файлы

- `scripts/build-tools/buildMode.mjs`
- `scripts/build-tools/devMode.mjs`
- `scripts/build-tools/prepareImages.mjs`
- `scripts/build-tools/prepareImages.test.mjs`

Объём исходных скриптов: 215 строк. Порядок чтения и лимит контекста указаны в
[плане](../plan/20261208-scripts-reorganization.md).

### Целевые проверки

- node --test scripts/build-tools/prepareImages.test.mjs
- pnpm build:development
- pnpm build:production
- Запустить `pnpm run dev --port 4340 --host` при свободном порте 4340.
  Проверить, что адрес прослушивания порта — `0.0.0.0` или `::`. Затем
  остановить сервер штатной командой.

## Handoff

Заполнить при исполнении.
