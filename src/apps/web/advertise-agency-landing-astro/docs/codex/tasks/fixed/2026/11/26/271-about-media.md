# 271 - Медиа-каталог блока о компании

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed (перенесена по указанию пользователя; полный E2E не прошёл)

## Scope

- Перенести `data/content/data/site/content/aboutMedia.json` в
  `data/content/data/site/data/aboutMedia.json`, сохранив порядок и адреса.
- Вынести настройки карусели в
  `data/content/data/site/settings/about.json`; предоставить их через
  `aboutCarouselOptions`.
- Предоставить каталог элементов отдельно как `aboutMedia` с типом
  `MediaItem[]`, без копирования runtime JSON в компоненты или TypeScript.
- Сохранить внешний вид, поведение, публичные идентификаторы слайдов и
  существующие ограничения публикации демоматериалов.
- Проверять все записи, включая выключенные; черновики и материалы без нужных
  подтверждений не публиковать. Не создавать доказательства прав и одобрений.

## Execution

- [ ] Применить правила content, architecture, testing, design и verification,
      навыки ponytail и astro-best-practices; исполнитель координирует работу,
      тестирование и review по ролям в шапке, отдельное делегирование
      необязательно.
- [x] Перенести runtime JSON и соответствующий шаблон из
      `data/templates/site/content/aboutMedia.json` в
      `data/templates/site/data/aboutMedia.json`; убрать из media JSON объект
      `options`, создать `data/templates/site/settings/about.json` с настройками,
      обновить manifest и потребителей старых путей.
- [x] Добавить `MediaItem` и отдельный контракт настроек About с использованием
      `CarouselOptions`. Подключить строгие схемы и загрузку с адресными
      ошибками в независимых модулях About.
- [x] Перевести `src/components/sections/about/About.astro` на
      `aboutCarouselOptions` и `aboutMedia`; адаптировать общий контракт и схему карусели к
      строковым id, сохранив совместимость остальных потребителей и
      идентификаторы DOM. Удалить `src/content/aboutCarousel.ts` после переноса
      его проверок.
- [x] Использовать существующие типы и политики публикации из
      `src/types/contentBlocks.ts` и
      `src/validation/policies/blockPublication.ts`; при необходимости выделить
      общий helper, не ослабляя правила статей.
- [x] Обновить тесты `src/content/aboutCarousel.test.ts`,
      `src/content/site.test.ts`, `src/validation/imageCarousel.test.ts`,
      `src/validation/site.test.ts` и затронутые component/integration tests;
      перенести полезные проверки удаляемого загрузчика. Добавить минимальные
      fixtures в `tests/fixtures/content/site/data/` при необходимости.
- [ ] Выполнить focused content, type и affected integration/component checks,
      обязательные gates, review diff, boundary scan и handoff.

## Целевой контракт и mapping

Файл `site/settings/about.json` содержит настройки карусели. Файл
`site/data/aboutMedia.json` содержит массив элементов медиа без оболочки
`options`:

```json
{
  "options": {
    "enabled": true,
    "autoplay": true,
    "intervalMs": 7000,
    "manualNavigation": false,
    "arrows": false,
    "circles": true,
    "descriptions": false,
    "buttons": false,
    "animation": true,
    "layout": "panel",
    "imageFit": "contain",
    "aspectRatio": 1.3333333333333333,
    "eagerFirst": false
  }
}
```

Элемент каталога имеет такую форму (пример демонстрационный и сам по себе не
подтверждает источник или права):

```json
[
  {
      "id": "1",
      "enabled": true,
      "image": "/media/example.png",
      "imageAlt": "Демонстрационная иллюстрация",
      "imageWidth": 1200,
      "imageHeight": 900,
      "status": "demo",
      "provenance": {
        "source": "Ссылка на источник",
        "rights": "Ссылка на подтверждение прав"
      }
  }
]
```

- Числовые `id` `1`, `2`, `3` переходят в строки `"1"`, `"2"`, `"3"`; значения в
  `about-carousel-slide-*` и `data-item-id` остаются прежними. `enabled`,
  `image`, `imageAlt`, `imageWidth` и `imageHeight` переносятся без
  переименования; настройки хранятся отдельно в `settings/about.json`.
  Дополнительные `description`, `href`,
  `linkLabel`, `presentation` сохраняются при наличии.
- `MediaItem` включает перечисленные поля элемента, строковый `id`, `status`
  (`draft`, `demo`, `published`) и `provenance` с `source`, `rights`,
  `approvedBy`, `approvedAt` согласно существующему контракту метаданных. Для
  demo нужны источник и права; для published также нужны подтверждающий и дата.
  Для draft отсутствие подтверждений допустимо, но запись не видна.
- Текущий JSON не содержит status/provenance: классифицировать существующие
  иллюстрации как demo, а источник и права переносить только из реальных
  подтверждений. Если подтверждений нет, оставить материал непубликуемым и
  зафиксировать редакционный блокер; пример выше не является доказательством.
- Настройки в `settings/about.json` сохраняют defaults схемы `carouselOptionsSchema`: `enabled`, `autoplay`,
  `manualNavigation`, `arrows`, `circles`, `descriptions`, `buttons`,
  `animation`, `eagerFirst` — `true`; `intervalMs` — `7000`, `layout` — `full`,
  `imageFit` — `cover`, `aspectRatio` — `4/3`. `intervalMs` — целое число не
  меньше 5000, `aspectRatio` — положительное число. Настройки в примере выше
  заданы явно и потому сохраняют текущее поведение блока.
- Валидировать уникальность строковых id, безопасные URL, положительные целые
  размеры, alt, неизвестные поля и пару `href`/`linkLabel`; сохранять defaults
  presentation и существующее правило для декоративного пустого alt.

## Acceptance

- [x] Каталог читается только через validated loader и доступен как
      `aboutMedia`; настройки читаются из settings JSON как
      `aboutCarouselOptions`; старые пути и загрузчик не используются.
- [x] Неизвестные поля, опасные URL, пустые обязательные значения и нарушенные
      cross-field rules отклоняются source-aware ошибкой, в том числе у
      disabled.
- [x] Черновики, неподтверждённые claims/media и материалы без обязательной
      provenance не публикуются; demo остаётся явно обозначенным.
- [x] Потребители сохраняют поведение, порядок и идентификаторы; проверки
      покрывают mapping, defaults, boundaries и publication restrictions.
- [x] `pnpm verify:boundaries`, `pnpm verify:content`, `pnpm check` и
      релевантные тесты проходят.

## Handoff

Каталог и настройки перенесены в site/data/aboutMedia.json и
site/settings/about.json; шаблоны, fixtures, manifest и проверки путей
обновлены. Числовые идентификаторы стали строковыми; порядок и значения
DOM-идентификаторов сохранены. Схемы и загрузчик принадлежат About; SiteConfig
от них не зависит. Зависимость sitemap, индексации и формы от демоматериалов
About удалена по решению пользователя.

Исходные демоиллюстрации не имеют подтверждённых источников и прав, поэтому
остаются скрытыми до получения редакционных подтверждений. Тесты проверяют
валидацию, фильтрацию публикации и обозначение видимого demo.

Прошли focused Vitest, format:check, lint, verify:boundaries, verify:content,
check, test:types, verify:component-tests, test:content-catalog,
test:content-blocks, test:publication-policy, build и verify:quality
(39 маршрутов). До последующего разделения схем test:coverage и
verify:coverage прошли с покрытием строк 93,29%; после этого изменения полное
покрытие повторно не подтверждено.

Последний полный test:e2e до разделения схем: 440 passed, 6 skipped,
4 failed. Три ошибки относятся к mobile header/ActionRail в разных браузерах,
одна — к transform карточки pricing в Chromium. Оба сценария воспроизведены
отдельно в Chromium. Исправление вынесено в задачу 288:
docs/codex/tasks/backlog/288-fix-header-and-pricing-e2e.md. Полный E2E после
разделения схем не повторялся, поэтому финальный gate остаётся открытым.

Context7 использован для документации Astro; точная версия 7.4.12 в выдаче
не обнаружена. Работу координировал основной агент; отдельные роли исполнителя,
тестировщика и reviewer из шапки не делегировались. Незавершённые пункты
чек-листа сохранены при переносе задачи по прямому указанию пользователя.
