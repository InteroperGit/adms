# 247. Подключить Card в отзывах, подтверждениях производства и гарантиях

- **Executor:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `high`.

Статус `fixed`. Создана 2026-11-22.

Часть задачи [245][master]. Зависит от задачи [246][base].

## Scope

- Использовать `ui/Card` в `ReviewCard`, `ProductionEvidenceCard` и
  `WarrantyCard`.
- Сохранить семантику отзыва и доступность карточек производства и гарантий.

## Execution

Роли выполняются последовательно. Применить `ponytail` и
`astro-best-practices` при реализации и `playwright` при браузерной проверке.

- [x] Перенести подзадачу в `todo`. Прочитать правила архитектуры,
      дизайна, тестирования и проверки. [Правила проекта][rules]
- [x] `ReviewCard` — сохранить `figure` и `figcaption` на прежних уровнях.
      Добавить `figure` в поддерживаемые теги `Card` и проверить передачу
      атрибутов. Карточка получает визуальный hover без новой остановки Tab.
      [ReviewCard.astro][review]
- [x] `ProductionEvidenceCard` — сохранить `article`, фокус и доступное имя.
      Заменить локальное hover-правило общим; не выделять поверхность при
      фокусе. Видимый `:focus-visible` контур остаётся.
      [ProductionEvidenceCard.astro][evidence]
- [x] `WarrantyCard` — сохранить `article`, фокус, заголовок и детали гарантии.
      Заменить локальное hover-правило общим; не выделять поверхность при
      фокусе. Видимый `:focus-visible` контур остаётся.
      [WarrantyCard.astro][warranty]
- [x] Удалить дубли стилей поверхности и состояний. Сверить каскад, размеры,
      отступы и видимый фокус. В colocated-тестах проверить корневой тег,
      класс `card-surface`, нужные атрибуты и содержимое.
- [x] Запустить `pnpm test:integration` для главной и E2E
      `tests/e2e/productionAndGuarantees.spec.ts`. Добавить в существующий
      E2E проверку outline и отсутствия эффекта поверхности при фокусе корня,
      а также поведения reduced motion
      через `expect.poll` или retry-assertions.
- [x] Прогнать colocated-тесты затронутых файлов через
      `pnpm exec vitest run`. Запустить `pnpm verify:component-tests`,
      `pnpm check:style`, `pnpm check` и `pnpm verify:boundaries`.
      [Правила проверок][verification]
- [x] Просмотреть diff и записать команды, результаты, браузеры и фактическую
      маршрутизацию моделей в Handoff.

## Acceptance

- [x] У отзывов сохранены цитата, автор и вложенность `figcaption`. Hover
      работает в обеих темах, порядок Tab сохранён.
- [x] Карточки производства и гарантий подсвечиваются при hover, но не при
      фокусе корня. Видимый индикатор фокуса различим. При reduced motion
      hover-подсветка применяется сразу и без подъёма.
- [x] На узком и широком экранах сохраняются сетки и перенос текста.

## Handoff

Реализация: Sol (`gpt-6.2-sol`), high. Тестирование: Terra (`gpt-6.1-terra`),
high. Review: Sol (`gpt-6.1-sol`), high. E2E проверяет ReviewCard в обеих темах,
а также focus/reduced-motion для evidence и warranty на synthetic-only route.
Integration: 73/73; browser matrix: 132/132 across Chromium, Firefox and
WebKit. Style, Astro, boundaries, component placement and formatting checks
passed. No unresolved findings.

Последующее требование пользователя удалило общее выделение `Card` при фокусе.
Проверки отсутствия эффекта поверхности и сохранения видимого outline обновлены
в E2E-проверках задачи 248.

[master]: 245-share-card-interaction-styles.md
[base]: 246-move-card-effects-to-ui-card.md
[rules]: ../../../../../rules/index.md
[review]: ../../../../../../../src/components/features/reviews/ReviewCard.astro
[evidence]:
  ../../../../../../../src/components/sections/production-and-guarantees/evidence/ProductionEvidenceCard.astro
[warranty]:
  ../../../../../../../src/components/sections/production-and-guarantees/warranty/WarrantyCard.astro
[verification]: ../../../../../rules/verification.md
