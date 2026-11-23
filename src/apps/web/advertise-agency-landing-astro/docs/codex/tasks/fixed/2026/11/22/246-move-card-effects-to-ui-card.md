# 246. Перенести общие эффекты в Card

- **Executor:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `high`.

Статус `fixed`. Создана 2026-11-22.

Часть задачи [245][master].

## Scope

- Перенести эффект поверхности из `CatalogCard` в `ui/Card`.
- Сохранить API `Card`, разметку каталога и маршруты проектов и услуг.

## Execution

Роли выполняются последовательно. Применить `ponytail` и
`astro-best-practices` при реализации и `playwright` при браузерной проверке.

- [x] Перенести подзадачу в `todo`. Прочитать правила архитектуры,
      дизайна, тестирования и проверки. [Правила проекта][rules]
- [x] Перенести в `Card` эффект рамки, тени и подъёма из `CatalogCard`.
      Переходы идут `180ms ease`. Активное состояние использует рамку
      `var(--color-primary)`, тень `var(--shadow-elevated)` и подъём
      на `0.125rem`. Цвет фона сохраняется при наведении, нажатии и фокусе.
      Состояние покоя возвращается при уходе указателя.
      [Текущий эффект][catalog-card] · [Общий компонент][card]
- [x] Применять наведение на устройствах с поддержкой hover по правилам проекта.
      Не выделять поверхность по фокусу корня или потомка. Сохранить видимый
      `:focus-visible` и существующую последовательность Tab. При
      `prefers-reduced-motion: reduce` применять hover-подсветку сразу, без
      подъёма.
- [x] Удалить из `CatalogCard` перенесённые переходы, состояния и правила
      reduced motion. Оставить локальные сетку содержимого, изображение,
      типографику и ссылки. Проверить оба адаптера и все страницы каталога.
- [x] В `Card.test.ts` и `CatalogCard.test.ts` проверить корневые теги,
      `card-surface`, слот, классы и передачу атрибутов. Запустить
      `pnpm test:integration`.
- [x] В существующем E2E каталога сравнить вычисленные стили до, во время
      и после активного состояния через `expect.poll` или retry-assertions.
      Запустить `content/catalog.spec.ts`, `content/catalogPagination.spec.ts`
      и `services.spec.ts` из `tests/e2e/`.
- [x] Прогнать colocated-тесты затронутых файлов через
      `pnpm exec vitest run`. Запустить `pnpm verify:component-tests`,
      `pnpm check:style`, `pnpm check` и `pnpm verify:boundaries`.
      [Правила проверок][verification]
- [x] Просмотреть diff и записать команды, результаты, браузеры и фактическую
      маршрутизацию моделей в Handoff.

## Acceptance

- [x] На главной, в `/projects/` и в `/projects/page/[page]/` при наличии
      соответствующих фикстур карточки сохраняют доступные имена и ссылки.
      Поиск, фильтр и пагинация каталога работают как прежде. Услуги ведут на
      свои страницы, а проекты — на детальные страницы.
- [x] На десктопе рамка, тень и подъём срабатывают при наведении и
      возвращаются в исходное состояние. Фон сохраняет цвет при наведении,
      нажатии и фокусе. Проверены светлая и тёмная темы, включая читаемость
      текста поверх изображений.
- [x] Tab и Shift+Tab сохраняют порядок обхода. Фокус на карточке или её
      вложенном элементе не выделяет поверхность; собственный индикатор
      `:focus-visible` остаётся различимым. На сенсорном экране после касания
      отсутствует залипание hover. При reduced motion hover-подсветка
      появляется без перехода и смещения. CSS-эффекты работают без JS.

## Handoff

Реализация: Sol (`gpt-6.2-sol`), high. Тестирование: Terra (`gpt-6.1-terra`),
high. Review: Sol (`gpt-6.1-sol`), high. Component/integration: 411/411 и
73/73; E2E matrix 132/132 across Chromium, Firefox and WebKit. `check`,
`check:style`, `verify:boundaries`, `verify:component-tests` и
`format:check` passed. No unresolved findings.

Последующее требование пользователя удалило из `Card` общий эффект фокуса.
Hover и базовый индикатор `:focus-visible` сохранены; повторные проверки
потребителей записаны в задаче 248.

[master]: 245-share-card-interaction-styles.md
[rules]: ../../../../../rules/index.md
[catalog-card]: ../../../../../../../src/components/features/catalog/CatalogCard.astro
[card]: ../../../../../../../src/components/ui/Card.astro
[verification]: ../../../../../rules/verification.md
