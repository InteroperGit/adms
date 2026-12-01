# 304 — Скачивание файла из статьи

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed  
Очередь: Вторая очередь

## Scope

Блок `download` для публичного файла сайта с полями адреса, названия и формата.

Для изменения блока используйте `src/types/contentBlocks.ts`,
`src/validation/contentBlocks.ts`, `src/content/mdxBlocks.mjs`,
`src/components/features/articles/ContentBlocks.astro` и
`src/validation/policies/blockPublication.ts`. Примеры и тестовые данные храните
в `tests/fixtures/content/`.

- Создать отдельный компонент
  `src/components/features/articles/blocks/DownloadBlock.astro`.

## Execution

- [x] Ограничить адрес локальным публичным путём по действующим правилам
      проекта. Показать название и формат рядом с обычной ссылкой для
      скачивания. Использовать HTML-атрибут `download` для файла с того же
      сайта.
- [x] Добавить синтетический тестовый пример. Проверить представление на длинном
      названии и узком экране.
- [x] Добавить редакторский пример для MDX и JSON и запустить только
      сфокусированные тесты затронутых файлов и поведения, включая проверки
      схемы, публикации и точек входа, если они изменены. Полные наборы тестов и
      `pnpm verify` не запускать. Выполнить применимые нетестовые проверки из
      [verification.md](../../../../../rules/verification.md), включая `pnpm check`;
      проверить узкий экран и клавиатуру для визуальных и интерактивных
      изменений соответственно.
- [x] Просмотреть итоговый diff и записать в Handoff затронутые файлы, модель,
      команды, результаты и оставшиеся ограничения.

- [x] Обновить существующую статью `data/content/data/articles/projects/2.mdx`
      для визуальной проверки. Добавить ссылку на существующий разрешённый
      публичный файл, связанный с проектом. Проверить название, формат и
      фактическое скачивание. Сохранить статус публикации, существующие права и
      остальные блоки статьи. Если для примера недостаёт подтверждённых данных,
      записать конкретный недостающий материал в Handoff и оставить пункт
      открытым.

## Acceptance

- [x] Запустить `pnpm verify:content` после правки статьи. Открыть
      `/projects/2/` через локальный `pnpm dev` и проверить внешний вид на
      ширине телефона и компьютера. Указать в Handoff место примера и результат
      просмотра.

- [x] Ссылка доступна с клавиатуры и указывает на ожидаемый файл. Название и
      формат видны до скачивания.
- [x] Небезопасные и внешние адреса отклоняются. Проверка не требует публикации
      реального файла.
- [x] Проверки и примеры охватывают штатные точки входа и совместимость с
      прежними данными. Результаты записаны в Handoff.

## Handoff

Implemented download type and schema, local URL validation, MDX mapping,
article renderer, independent rights policy, authoring label, and synthetic
MDX/JSON fixtures. Added component, schema, publication, integration and
browser checks. Primary agent (GPT-6); no delegation. Reasoning effort was not
reported by the execution environment.

The user authorized distribution of `public/favicon.svg`; the article example
is immediately before the overview heading and identifies it as the site logo,
not a project deliverable. Existing article status and other blocks are intact.
Chromium on local `pnpm dev` at 320 and 1280 pixels showed the title and format,
keyboard activation downloaded `favicon.svg`, and SHA-256 matched the source.
No horizontal overflow was observed. Screenshots: `output/task304/`.

Passed: focused content and publication scripts, type contracts, 56 focused
unit tests, 31 article integration tests, Chromium fixture checks at 320 and
1280 pixels, `pnpm verify:content`, `pnpm verify:boundaries`, `pnpm check`,
`pnpm lint`, `pnpm format:check`, `pnpm verify:component-tests`, and
`git diff --check`. Fixed five pre-existing section test helper imports and
restored three corrupted Russian expectations; the affected tests passed.
Full suites and `pnpm verify` were not run as specified by the task.
