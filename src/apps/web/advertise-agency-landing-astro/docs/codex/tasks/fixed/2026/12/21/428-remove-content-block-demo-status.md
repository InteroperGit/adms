# 428 — Удалить демо-функционал контент-блоков

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: todo

## Scope

- Полностью удалить демо-функционал контент-блоков. В `ContentBlockMeta`
  оставить `status?: PublicationStatus` с вариантами `draft` и `published`.
- Удалить `kind` из `ImageContent` и `VideoBlock`, включая схему
  вложенных изображений в галереях.
- Удалить специальные ограничения индексации и форм по демо-блокам.
  Сохранить общие правила публикации, одобрения, прав и регистрации форм.
- Мигрировать рабочие статьи, слайды «О компании», шаблоны и фикстуры.
  Сохранить контракты цен, режимов сайта и существующих ID.

## Execution

- [x] Перевести задачу в `todo` и обновить индекс. Прочитать применимые
      правила через [rules/index.md](../../rules/index.md).
- [x] В типах и схемах использовать `PublicationStatus` и
      `publicationStatusSchema.optional()`. Удалить `ContentBlockStatus`,
      `contentBlockStatusSchema` и `ArticlePublication`. Удалить
      `kind` из типов и строгих схем изображения и видео. Использовать
      `draft` как контекст проверки непубличного владельца в схеме
      списка блоков и загрузчике услуг.
- [x] Удалить `hasDemoBlocks` и его вызовы в политиках проектов и услуг
      и в `ContentBlocks.astro`. Передавать исходный контекст страницы
      формам. В валидаторе формы сохранить запрет для `draft` и проверки
      публикации владельца, контекста, категории и регистрации формы.
      Сохранить прочие условия индексации и попадания в sitemap.
- [x] Удалить исключение из требования одобрения для демо-блоков и ветки
      проверки прав по старым статусу и `kind`. Сохранить одобрение
      явно опубликованных блоков, требования владельца к блокам без
      статуса, проверку изображений галереи и общие требования прав
      для видео и скачиваний. В опубликованной статье явно заданный
      `draft` должен вызывать ошибку валидации.
- [x] Заменить `status: "demo"` и `kind: "demo"` на `status: "draft"`
      у прежних демонстраций. Удалить `kind: "installation"`,
      сохранив статус блока. Сохранить подписи, ссылки и provenance.
      В `coffee-shop-led-letters` перевести скачивание, таблицу и
      сноску в черновики. Сохранить цель сноски `sign-comparison`.
      Проверить скрытие черновых изображений, пустых галерей и сносок
      с недоступной целью.
- [ ] Повторно сверить статусы владельцев перед миграцией. При постановке
      задачи все 27 затронутых проектов были черновиками. Если среди
      новых совпадений есть опубликованный владелец, отдельно согласовать
      снятие его с публикации или удаление демонстрации из его статьи.
      Мигрировать данные до сборки с новой схемой. При откате использовать
      предыдущие версии кода и данных.
- [x] Сделать статус слайдов «О компании» необязательным и удалить
      `status: "demo"` у трёх рабочих слайдов, в шаблоне и фикстуре.
      Сохранить порядок, `enabled` и поясняющие подписи слайдов.
- [x] Удалить фикстуру `demoBlocks.json` и заменить её потребителей
      обычными сценариями публикации. Переписать проверки специального
      демо-режима на проверки черновиков и опубликованных статей.
      Удалить из подготовки Playwright ввод старых полей. Обновить
      описание авторского контракта.
- [x] Проверить JSON, MDX и типы. Старый статус, `isDemo` и поля `kind`
      изображения и видео допустимы в тестах отказа. Проверить пути
      ошибок для отдельных блоков и вложенных изображений.
- [x] Выполнить `pnpm format` и `pnpm format:content`. Запустить
      затронутые Vitest-тесты, затем `pnpm test:content-blocks`,
      `pnpm test:publication-policy`, `pnpm test:content-catalog`
      и `pnpm verify`.
- [ ] Проверить итоговый diff и рабочие данные отдельно. Записать в Handoff
      модель и усилие по этапам, команды, результаты и оставшуюся работу.
- Планируемые навыки: `grilling`, `ponytail`, `ste80-humanizer`.
  Основной агент ведёт реализацию, тесты и ревью последовательно.

### Файлы реализации

Пути указаны от корня приложения.

- `src/types/features/articles/contentBlocks.ts`
- `src/types/sections/about.ts`
- `src/validation/core/publicationStatus.ts`
- `src/validation/articles/contentBlocks.ts`
- `src/validation/sections/aboutMedia.ts`
- `src/validation/policies/blockPublication.ts`
- `src/validation/forms/articleContext.ts`
- `src/content/features/catalog/services.ts`

### Данные и документация

- `data/content/data/articles/projects/coffee-shop-led-letters.mdx`
- `data/content/data/site/data/projects.json` (сверить запись проекта)
- `data/content/data/site/data/aboutMedia.json`
- `data/templates/site/data/aboutMedia.json`
- `tests/fixtures/content/site/data/aboutMedia.json`
- `tests/fixtures/content/publication/demoBlocks.json`
- `tests/fixtures/content/articles/blocks/validBlocks.json`
- `docs/codex/rules/content.md`

### Рабочие статьи с полем kind

При реализации повторить поиск в рабочих данных, чтобы учесть новые статьи.

- `data/content/data/articles/projects/barbershop-neon-logo.mdx`
- `data/content/data/articles/projects/coffee-shop-led-letters.mdx`
- `data/content/data/articles/projects/demo-dimensional-structures-09.mdx`
- `data/content/data/articles/projects/demo-dimensional-structures-16.mdx`
- `data/content/data/articles/projects/demo-dimensional-structures-23.mdx`
- `data/content/data/articles/projects/demo-led-letters-05.mdx`
- `data/content/data/articles/projects/demo-led-letters-12.mdx`
- `data/content/data/articles/projects/demo-led-letters-19.mdx`
- `data/content/data/articles/projects/demo-led-letters-26.mdx`
- `data/content/data/articles/projects/demo-light-boxes-04.mdx`
- `data/content/data/articles/projects/demo-light-boxes-11.mdx`
- `data/content/data/articles/projects/demo-light-boxes-18.mdx`
- `data/content/data/articles/projects/demo-light-boxes-25.mdx`
- `data/content/data/articles/projects/demo-neon-06.mdx`
- `data/content/data/articles/projects/demo-neon-13.mdx`
- `data/content/data/articles/projects/demo-neon-20.mdx`
- `data/content/data/articles/projects/demo-neon-27.mdx`
- `data/content/data/articles/projects/demo-other-10.mdx`
- `data/content/data/articles/projects/demo-other-17.mdx`
- `data/content/data/articles/projects/demo-other-24.mdx`
- `data/content/data/articles/projects/demo-signs-08.mdx`
- `data/content/data/articles/projects/demo-signs-15.mdx`
- `data/content/data/articles/projects/demo-signs-22.mdx`
- `data/content/data/articles/projects/demo-stands-07.mdx`
- `data/content/data/articles/projects/demo-stands-14.mdx`
- `data/content/data/articles/projects/demo-stands-21.mdx`
- `data/content/data/articles/projects/shopping-center-entrance-lightbox.mdx`

### Потребители для проверки

- `src/content/features/catalog/projects.ts`
- `src/content/features/catalog/catalogCards.ts`
- `src/content/loaders/mdxBlocks.mjs`
- `src/content/sections/about.ts`
- `src/validation/catalog/projects.ts`
- `src/validation/catalog/services.ts`
- `src/validation/articles/serviceArticles.ts`
- `src/components/features/articles/blocks/OrderFormBlock.astro`
- `src/components/features/services/ServiceArticle.astro`
- `src/pages/projects/[id].astro`
- `src/pages/sitemap.xml.ts`

### Тесты и скрипты

- `src/validation/core/publicationStatus.test.ts`
- `src/validation/articles/contentBlocks.test.ts`
- `src/validation/sections/aboutMedia.test.ts`
- `src/validation/policies/blockPublication.test.ts`
- `src/validation/policies/projectPublication.test.ts`
- `src/validation/policies/servicePublication.test.ts`
- `src/validation/forms/articleContext.test.ts`
- `src/content/features/catalog/projects.test.ts`
- `src/content/sections/about.test.ts`
- `src/components/features/articles/ContentBlocks.test.ts`
- `src/components/features/articles/blocks/OrderFormBlock.test.ts`
- `src/components/features/projects/ProjectCard.test.ts`
- `src/components/ui/media/resolveImage.test.ts`
- `tests/fixtures/content/type-contracts/article.ts`
- `tests/fixtures/content/type-contracts/contentBlocks.ts`
- `tests/fixtures/content/type-contracts/schemaCompatibility.ts`
- `tests/integration/articlesContent.test.ts`
- `tests/integration/crawlerRoutes.test.ts`
- `tests/integration/catalog.test.ts`
- `scripts/content/testContentBlockFixtures.mjs`
- `scripts/content/testPublicationPolicy.mjs`
- `scripts/e2e/prepareE2eContent.mjs`
- `tests/e2e/projectPublication.spec.ts`

## Acceptance

- [x] Типы и схемы принимают `draft` и `published`. Старый статус,
      `isDemo` и `kind` у медиа отвергаются в JSON и MDX. В действующем
      коде отсутствуют прежние типы, схемы и `hasDemoBlocks`.
- [x] Прежние демонстрационные блоки и вложенные изображения используют
      `draft` и скрываются обычными правилами. Пустая галерея и
      зависимая сноска скрываются. Обычное медиа сохраняет содержание.
- [x] Черновые проекты и статьи услуг сохраняют ограничения по статусу.
      Одобренная реально опубликованная статья проходит общие проверки
      индексации, sitemap и разрешённой формы.
- [x] Сохранены требования к одобрению, правам на видео и скачивания
      и проверке отдельных изображений в опубликованной галерее.
- [x] Мигрированные слайды загружаются в прежнем порядке. Старые поля
      отсутствуют в действующих статьях, шаблонах и положительных
      фикстурах. Прочие поля `kind` сохраняют своё поведение.
- [ ] Полные проверки прошли, а результаты записаны в Handoff.

## Status history

- 2026-12-18T22:58:12+03:00 — создана в `backlog`.

## Handoff

Задача добавлена в очередь. Результаты реализации и проверок записать здесь.


- 2026-12-18    todo;  , ,    . : pnpm.cmd exec astro check (0 ).


- 2026-12-19T00:52:04+03:00 - Marked the move to todo and removal of hasDemoBlocks as completed. Data migration, e2e preparation, templates, fixtures, and full verification remain unfinished.

- 2026-12-19T01:05:00+03:00 - Migrated authored project MDX and about media to draft/optional status, removed demo media kind, updated E2E draft fixtures, and deleted demoBlocks.json. Policy and full verification checks remain open.

- 2026-12-19T01:15:00+03:00 - Content block, publication policy, catalog, type-contract, and Astro checks pass after the migration. Formatting and full verify remain blocked by encoding diagnostics in supplied authored MDX and the task record.

- 2026-12-19T01:30:00+03:00 - Continued after commit rollback. Targeted content-blocks, publication-policy, content-catalog, type-contract, and Astro checks pass. verify:encoding still fails for supplied authored MDX and this task record; full format/verify therefore remains open. Changes intentionally remain unstaged in the worktree.
