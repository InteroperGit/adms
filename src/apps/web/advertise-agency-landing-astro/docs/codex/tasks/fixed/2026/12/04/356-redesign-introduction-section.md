# 356 — Обновить секцию Introduction на главной

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (archived at user request; outstanding checks remain open)

## Scope

- `cardColumns` selects a two- or three-column grid. Cards may supply `width`
  and `height` spans from one to three cells; defaults are one. Card width may
  not exceed the grid columns. On narrow screens cards stack and grow naturally.
  Shared card data and validation live outside the Introduction feature.
- Separate the location badge and card grid into section components.

- Introduction cards are an ordered content array. Each card supplies its
  `variant` (`dark`, `light`, `accent`, or `neutral`), optional `glow`,
  optional `href`, and optional `titleSize`. The section does not identify
  services or derive their destinations. This replaces the earlier named-card
  and publication-dependent link requirements below. When an optional action
  label and card href are both present, the action uses that href.

- Optional card `href` in content makes the entire card a keyboard-accessible link; empty or absent values leave it noninteractive. The three introduction cards link to `/#order-inquiry`. Independent actions remain usable. This replaces the previous requirement that card surfaces are never links.

- Card title size comes from optional `titleSize` in content: `small`, `medium`,
  or `large`; missing values use `medium`. Themes own responsive sizes. The
  introduction uses `medium`, `small`, and `large`, respectively.
- Card action labels are optional; omit the action when the label is empty or
  absent. Use a `Badge` with Lucide `MapPin` for the location. The light Terra
  approval surface and badge use `#FBEFE8` through the theme palette.

- Начать после [задачи 355][cards]. Использовать утверждённые тексты из
  [макета][mockup]. Светлая Terra следует макету, остальные варианты тем
  используют ту же композицию и свои цветовые и типографические токены.
- Слева разместить геометку «Череповец», один `h1`, описание и две кнопки.
  Справа собрать CSS Grid из двух колонок и двух рядов. «Световые буквы»
  занимают оба ряда слева, «Согласование» и «Неон» — по одному ряду справа.
- Ниже `1024 px` показать карточки одним столбцом после кнопок в порядке
  «Световые буквы», «Согласование», «Неон». Использовать существующий порог
  `--viewport-desktop`. Визуальный порядок соответствует порядку фокуса.
- Оставить `heading` строкой. Разрешить обычный текст или одну пару `<b>…</b>`
  с непустым содержимым. Например, `Изготовление <b>вывесок и наружной
  рекламы</b> в Череповце`. Отклонять атрибуты, незакрытые, вложенные и
  посторонние теги при валидации контента.
- Вывести части `heading` обычной интерполяцией Astro внутри одного `h1`.
  Акцент вывести строчным `<span>` с той же насыщенностью шрифта. Сохранить
  пробелы и естественные переносы. Для основного цвета использовать
  `--site-muted`, для акцента — семантический токен темы: значение Terra
  соответствует `--terra-display-accent`, Classic — `--site-accent`.
  Определить соответствие в палитрах тем, не обращаясь к токенам конкретной
  темы из компонента секции.
- Хранить заголовки и описания карточек и подпись второй кнопки в валидируемом
  контенте Introduction. Удалить `photo` из контракта и убрать отдельный
  компонент фото. Обновить рабочие данные, шаблон, типы, схему, загрузчик и
  фикстуры согласованно. Подготовить рабочий JSON новой схемы для целевой
  среды вместе с обновлением приложения.
- Хранить необязательные адреса декоративных SVG карточек в валидируемом
  контенте Introduction и передавать их в `ServicePromoCard`. Обеспечить
  доступность этих файлов в целевой среде с учётом исключения `public/*` из Git.
- Использовать `ServicePromoCard` из задачи 355: варианты `dark`, `light` и
  `accent` для «Световых букв», «Согласования» и «Неона» соответственно;
  включить исходное свечение заголовка «Неона». Цвета и типографику брать из
  семантических токенов активной темы.
- «Обсудить проект» и «Согласование» ведут на `/#order-inquiry`, «Смотреть
  услуги» — на `/#services`. Для «Световых букв» (`svetovye-bukvy`) и «Неона»
  (`neon`) брать `href` из каталога, если статья опубликована по действующему
  правилу `isServiceArticlePublished`. До публикации или при отсутствии
  адреса вести на `/#order-inquiry`.
- Передавать адрес каждой карточки её отдельному действию. Вся поверхность
  карточки не является ссылкой; интерактивные метки имеют собственные действия,
  неинтерактивные остаются текстом.

## Execution

- [x] Прочитать применимые [правила][rules] и использовать применимые навыки.
- [x] Обновить контракт и контент Introduction, включая разрешённую разметку
      заголовка. Обновить зависимые тесты и экспорты, убрать устаревшие типы
      и тесты фотографии.
- [x] Собрать секцию с отдельными компонентами геометки и сетки и `ServicePromoCard`,
      варианты и вычисленные ссылки отдельным действиям. Переиспользовать
      текущие компоненты кнопок секции и политику публикации статей.
- [x] Проверить заголовок с акцентом, без акцента и с ошибочной разметкой.
      Покрыть ссылки для опубликованных и неопубликованных статей обеих услуг.
      Запустить `pnpm format` и затронутые тесты контента и компонентов.
- [ ] Сверить скриншот светлой Terra на `1280 px`. Проверить остальные
      варианты тем, мобильный и планшетный виды, обе стороны порога `1024 px`,
      длинные строки и увеличение текста и масштаба. Проверить наведение,
      клавиатурный фокус, контраст, уменьшенное движение и все пять переходов.
      Проверить, что штамп `approved.svg` виден целиком без обрезки.
- [ ] Запустить `pnpm verify`. Просмотреть
      diff и записать фактические модели, результаты, снимки и требования к
      обновлению контента в Handoff.
- [x] Запустить `pnpm test:publication-policy`.

## Acceptance

- [ ] Секция совпадает с композицией макета светлой Terra. Все варианты тем
      сохраняют читаемость, порядок карточек и доступность действий.
- [x] Секция выводит один `h1`. Акцент применяется только к отмеченной фразе,
      а обычный заголовок целиком использует основной цвет.
- [x] Обе кнопки секции ведут по заданным адресам; ссылки карточек задаются
      контентом, а текущие три карточки ведут на `/#order-inquiry`.
- [ ] Декоративные SVG доступны в целевой среде; штамп отображается целиком.
      Компоненты секции используют семантические токены активной темы.
- [x] Рабочие данные, шаблон, типы, схема и фикстуры используют новый контракт.
      Проверки выполнены; полная визуальная приёмка остаётся открытой.

## Handoff

По уточнению пользователя кнопки карточек скрыты при отсутствии подписи;
подписи удалены из рабочего контента. Это уточнение заменяет требование выше
о непременном выводе действий карточек.

Обновлены схема, данные, общие типы карточек и секция с контентным массивом
карточек и матричной сеткой. Рабочий JSON изменён локально и должен поставляться
вместе с приложением. Прошли `pnpm format`, `pnpm lint`, `pnpm check`,
`pnpm test:types`, `pnpm verify:css`, `pnpm verify:content`,
`pnpm verify:boundaries`, `pnpm test:publication-policy` и затронутые тесты.
SVG `public/icons/services/letter-a.svg` и `approved.svg` подключены через
рабочий JSON; поскольку `public` исключён из Git, оба файла необходимо
поставить в целевую среду отдельно. Проверены наличие файлов, UTF-8, матрица
карточек на мобильной и десктопной ширине, ссылки карточек и 46 затронутых
тестов. Остаются визуальная приёмка всех тем и состояний, полный `pnpm verify`
и итоговое ревью.

[rules]: ../../../../../rules/index.md
[mockup]: ../../../../../../../output/claude_code/new_theme/introduction_section.png
[cards]: 355-reusable-service-cards.md
