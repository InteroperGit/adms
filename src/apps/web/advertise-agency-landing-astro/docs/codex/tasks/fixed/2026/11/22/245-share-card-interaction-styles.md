# 245. Перенести эффекты карточек в `ui/Card`

- **Executor:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `high`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `high`.

Статус `fixed`. Создана 2026-11-22.

## Scope

- Сделать `src/components/ui/Card.astro` владельцем общей подсветки рамки,
  изменения тени, лёгкого подъёма и переходов карточки.
- Сохранить цвет фона карточек при наведении, нажатии и фокусе.
- Перевести восемь самостоятельных карточек на композицию с `ui/Card`.
- Сохранить цепочку `ProjectCard` / `ServiceCard` → `CatalogCard` → `Card`.
- Сохранить семантику корневых элементов, слот, классы и передачу атрибутов.
- Сохранить содержимое, ссылки, фокус, адаптивную компоновку и управление
  каталогом и каруселями.
- Использовать CSS и существующие токены тем для общих эффектов.
- Ограничить работу поверхностями карточек. Медиа-слайды `ImageCarouselSlide`,
  плитки `ImageGalleryTiles` и `PhotoGrid`, панели форм и контактов, раскрытия FAQ,
  `OffersCarousel`, `CarouselCard` и `CylinderCarousel` остаются вне изменений;
  они исключены из объёма задачи по запросу пользователя.

## Execution

Роли выполняются последовательно. Подзадача 246 задаёт общий контракт.
Подзадачи 247–248 опираются на результат 246.

- [x] Принять общий эффект и регрессию каталога. [Задача 246][t246]
- [x] Принять миграцию отзывов и гарантий. [Задача 247][t247]
- [x] Принять миграцию карточек в `CardCarousel`. [Задача 248][t248]
- [x] Не менять `OffersCarousel`, `CarouselCard` и `CylinderCarousel` по
      запросу пользователя.
- [x] Просмотреть общий diff и сверить охват всех восьми карточек. Использовать
      Handoff подзадач. Повторить проверки, которые затронули позднейшие правки.
- [x] Свести результаты и ограничения в Handoff. Полный набор финальных
      проверок запускать по явному запросу. [Порядок работы][workflow]

## Acceptance

- [x] Каждая карточка из списка имеет один корневой элемент с `card-surface`.
      У проектов и услуг поверхность наследуется через `CatalogCard`.
      Общие эффекты заданы в `Card.astro`.
- [x] Пройдены критерии задач 246–248, включая `CardCarousel`, темы,
      клавиатуру, touch, reduced motion и работу без JavaScript.
- [x] В Handoff указаны фактически выполненные сценарии по Chromium, Firefox
      и WebKit. Замечания итогового ревью закрыты.

## Handoff

Реализованы задачи 246–248: все восемь карточных поверхностей используют
`Card`, фон сохраняется во всех состояниях. Проверки прошли: `pnpm.cmd exec
vitest run` (411), `pnpm.cmd test:integration` (73), `pnpm.cmd
verify:component-tests`, `pnpm.cmd check:style`, `pnpm.cmd check` (459 файлов,
0 diagnostics), `pnpm.cmd verify:boundaries` и `pnpm.cmd format:check`.
Команда `pnpm.cmd test:e2e tests/e2e/content/catalog.spec.ts
tests/e2e/content/catalogPagination.spec.ts tests/e2e/services.spec.ts
tests/e2e/productionAndGuarantees.spec.ts tests/e2e/businessSolutions.spec.ts
tests/e2e/pricingExamples.spec.ts tests/e2e/orderingProcess.spec.ts
tests/e2e/media/carousel.spec.ts tests/e2e/noJavascript.spec.ts
tests/e2e/reviewCard.spec.ts` прошла 132/132: 44 Chromium, 44 Firefox,
44 WebKit. Один Firefox timeout под параллельной нагрузкой прошёл в повторах;
последующий полный прогон без конкурирующих проверок прошёл.

`OffersCarousel`, `CarouselCard` и `CylinderCarousel` совпадают с `HEAD` и
исключены из объёма по запросу пользователя. В назначениях задач
указана Luna High; фактически реализацию, тестирование и review выполнили
Sol High, Terra High и Sol High соответственно, поскольку Luna недоступна в
селекторе агентов этой сессии.

[workflow]: ../../../../../rules/workflow.md
[t246]: 246-move-card-effects-to-ui-card.md
[t247]: 247-migrate-review-and-guarantee-cards.md
[t248]: 248-migrate-card-carousel-items.md
