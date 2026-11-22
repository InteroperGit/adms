# 248. Подключить Card в элементах CardCarousel

- **Executor:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `high`.

Статус `fixed`. Создана 2026-11-22.

Часть задачи [245][master]. Зависит от задачи [246][base].

## Scope

- Использовать `ui/Card` в `BusinessSolutionCard`, `PricingExample`,
  `OrderingStep` и `GuidanceCard`.
- Сохранить компоновку, фокус и управление `CardCarousel`.

## Execution

Роли выполняются последовательно. Применить `ponytail` и
`astro-best-practices` при реализации и `playwright` при браузерной проверке.

- [x] Перенести подзадачу в `todo`. Прочитать правила архитектуры,
      дизайна, тестирования и проверки. [Правила проекта][rules]
- [x] `BusinessSolutionCard` — сохранить `article`, внутреннюю галерею,
      выравнивание высот и CTA. Проверить независимое управление галереей и
      каруселью решений. [BusinessSolutionCard.astro][business]
- [x] `PricingExample` — сохранить `article`, изображение со скруглением,
      структуру списков и ссылку заявки. Проверить одну карточку и несколько
      карточек с предпросмотром следующей. [PricingExample.astro][pricing]
- [x] `OrderingStep` — сохранить `article`, порядок шагов, фокусируемость,
      видимый фокус и семантику списка в `CardCarousel`. [OrderingStep.astro][step]
- [x] `GuidanceCard` — сохранить `article`, иконку и доступную подпись.
      Проверить мобильную карусель и широкую сетку. [GuidanceCard.astro][guidance]
- [x] Удалить дубли стилей поверхности и состояний. Сверить каскад, размеры,
      отступы и видимый фокус. В colocated-тестах проверить корневой тег,
      класс `card-surface`, нужные атрибуты и содержимое.
- [x] Запустить `businessSolutions.spec.ts`, `pricingExamples.spec.ts`,
      `orderingProcess.spec.ts` и `productionAndGuarantees.spec.ts` из
      `tests/e2e/`. Проверить вычисленные стили при hover и фокусе на
      вложенной ссылке через `expect.poll` или retry-assertions.
- [x] Прогнать colocated-тесты затронутых файлов через
      `pnpm exec vitest run`. Запустить `pnpm verify:component-tests`,
      `pnpm check:style`, `pnpm check` и `pnpm verify:boundaries`.
      [Правила проверок][verification]
- [x] Просмотреть diff и записать команды, результаты, браузеры и фактическую
      маршрутизацию моделей в Handoff.

## Acceptance

- [x] На узком, среднем и широком экранах карточки сохраняют ширины и сетки.
      На каруселях работают мышь, свайп, клавиатура и предусмотренные кнопки.
      Подъём и тень не обрезаются у активной карточки, соседи не смещаются,
      CTA не срабатывает при drag. Вложенная галерея сохраняет управление.
- [x] Эффект виден в обеих темах. Фокус различим у краёв карусели.
      Пройдены сценарии reduced motion и прокрутки без JavaScript.

## Handoff

Реализация: Sol (`gpt-6.2-sol`), high. Тестирование: Terra (`gpt-6.1-terra`),
high. Review: Sol (`gpt-6.1-sol`), high. Component/integration: 411/411 and
73/73; 132/132 E2E passed across Chromium, Firefox and WebKit, including
responsive layouts, keyboard, mouse/touch drag, nested gallery, reduced motion
and no JavaScript. `check`, style, boundaries, component placement and
formatting passed. No unresolved findings.

[master]: 245-share-card-interaction-styles.md
[base]: 246-move-card-effects-to-ui-card.md
[rules]: ../../rules/index.md
[business]:
  ../../../../src/components/sections/business-solutions/BusinessSolutionCard.astro
[pricing]: ../../../../src/components/sections/pricing/PricingExample.astro
[step]: ../../../../src/components/sections/ordering-process/OrderingStep.astro
[guidance]:
  ../../../../src/components/sections/production-and-guarantees/GuidanceCard.astro
[verification]: ../../rules/verification.md
