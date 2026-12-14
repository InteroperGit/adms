# 416. Отделить контракт контента страницы услуг от view-модели

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Status:** todo

## Scope

- Убрать использование `ServicesPageCard` как модели, передаваемой в
  компоненты каталога.
- Переименовать тип исходного контента страницы в `ServicesPageCardContent`,
  чтобы явно отделить его от `ServiceCatalogItem`.
- Удалить наследование контентного типа от `ServicePromoCardOptions`.
- Оставить в контентном типе только поля, которые принадлежат JSON страницы:
  editorial-поля, размеры, настройки представления, явное `action` и
  `copyApproved`.
- Сохранить `ServiceCatalogItem` единой view-моделью для `ServicesCatalog` и
  адаптеров страницы и каталога.
- Сохранить проверку соответствия `servicesPageSchema` и доменного типа через
  `SameContract`.
- Не возвращать `href` на всю карточку; ссылки допускаются только в явном
  `action`.

## Execution

- [ ] Прочитать применимые правила, текущие типы, схему страницы, адаптеры и
  type-contract fixtures.
- [ ] Обновить типы страницы, схему и все импорты после переименования.
- [ ] Удалить зависимость контентного типа от `ServicePromoCardOptions` и
  устаревших полей компонента.
- [ ] Обновить type-contract fixtures и связанные проверки.
- [ ] Проверить, что `ServicesCatalog` принимает только `ServiceCatalogItem`.
- [ ] Выполнить форматирование и только связанные проверки типов, схем и
  компонентов.
- [ ] Провести ревью diff и записать файлы, команды, результаты и риски в
  Handoff.

## Acceptance

- [ ] В исходниках нет `ServicesPageCard` как публичного типа.
- [ ] `ServicesPageCardContent` описывает только контент страницы услуг и не
  расширяет `ServicePromoCardOptions`.
- [ ] `ServicesPageContent.cards` и `servicesPageSchema` используют новый тип
  без расхождения контракта.
- [ ] `ServiceCatalogItem` остаётся единой моделью входа для каталога.
- [ ] `action` имеет форму `{ label: string; href: string }`, а ссылки самой
  карточки отсутствуют.
- [ ] Связанные focused-проверки проходят; полный набор тестов не запускается
  без отдельного требования.

## Handoff

- `ServicesCatalog.astro` принимает `ServiceCatalogItem[]`; адаптеры страницы и
  секции возвращают эту модель. Тип, схема и компонент каталога используют
  `action` с `label` и `href` без ссылки на всю карточку.
- В `src/types/site/services.ts` пока используется `ServicesPageCard` с
  наследованием от `ServicePromoCardOptions`. Переименование и отделение
  контракта, обновление fixtures и связанные проверки ещё предстоят.
- Проверка выполнена по исходникам; тесты для задачи ещё не запускались.
- Не удалять тип контентного контракта без сохранения compile-time проверки
  схемы страницы.
