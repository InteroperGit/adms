# 426 — Перевести Project с content на article

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Terra (`gpt-6.1-terra`), reasoning: `medium`.
- **Reviewer:** Sol (`gpt-6.1-sol`), reasoning: `medium`.

Status: fixed
Created: 2026-12-18T01:38:00+03:00

## Status history

- 2026-12-18T01:38:00+03:00 — backlog
- 2026-12-18T06:40:00+03:00 — todo
- 2026-12-18T02:58:20+03:00 — fixed

## Scope

- Заменить в публичном типе `Project` верхнеуровневое
  `content: ContentBlock[]` на обязательное `article: Article`.
- Обновить Zod-схему, контрактные проверки и пути ошибок для
  `article.content`.
- Сохранить отдельный source-контракт `projectArticleSourceSchema` и
  преобразовать MDX/JSON источники в полноценный `Article` с метаданными
  проекта.
- Перевести все потребители, publication/order-form политики, fixtures и
  тесты на `project.article.content`.
- Сохранить прежнее поведение блоков, изображений, маршрутов, metadata и
  ограничений публикации.
- Не добавлять compatibility alias или двойное хранение `content`.
- Не менять runtime source-файлы сверх необходимого для текущего контракта
  загрузчика.

## Задействованные файлы

Ниже перечислены файлы, которые участвуют в миграции контракта, загрузке
проектов, runtime-потребителях, фикстурах и проверках.

### Типы, схемы и загрузчик

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\catalog\projects.ts` — публичный тип `Project` и импорт `Article`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\types\features\articles\article.ts` — общий тип `Article`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.ts` — source/final Zod-схемы, вложенная валидация `article.content`, publication и order-form правила.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.ts` — разрешение MDX/JSON источников в итоговый `Project`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.ts` — публикационная политика по `project.article.content`.

### Runtime-потребители

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\pages\projects\[id].astro` — страница проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCard.astro` — выбор изображения и отображение карточки.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\catalogCards.ts` — построение карточек каталога.

### Фикстуры и тесты

- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\helpers\fixtures.ts` — `buildProject()` и глубокая независимая копия `article.content`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\type-contracts\projects.ts` — type-contract fixture с обязательным `article`.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\catalog\projects.test.ts` — схема, ошибки и ограничения проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\projects.test.ts` — одинаковая форма MDX/JSON и клонирование блоков.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\validation\policies\projectPublication.test.ts` — публикационные ограничения.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\content\features\catalog\pricing.test.ts` — проектные mocks в проверке ссылок цен на проекты.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\articles\blocks\CatalogCardsBlock.test.ts` — project mocks в карточках каталога статьи.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCard.test.ts` — карточка проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\sections\projects\ProjectsSection.test.ts` — секция проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\catalog.test.ts` — интеграция каталога.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\crawlerRoutes.test.ts` — crawler routes и публикация проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\integration\articlesContent.test.ts` — интеграционные проверки article content.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\projects.json` — runtime-источник метаданных и ссылок на статьи.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\projects\1.mdx` — MDX-источник проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\catalog\projectCatalogRuntime.json` — runtime fixture каталога проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\project.json` — контрактный fixture проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\contracts\projectCatalog.json` — контрактный fixture каталога.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\data\projects.json` — интеграционный JSON-источник проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\fixtures\content\site\articles\projects\1.mdx` — интеграционный MDX-источник проекта.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\tests\e2e\projectPublication.spec.ts` — e2e-проверки публикации проектов.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\projectCatalogRuntime.ts` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\projectCatalogRuntime.test.ts` — runtime-контракт карточек каталога и его проверки.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.astro` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\src\components\features\projects\ProjectCatalogPage.test.ts` — страница каталога и проверки её данных.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\site\data\projects.json` и `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\data\templates\articles\projects\1.mdx` — шаблонные JSON/MDX источники.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\.codex\TASKS.md` — индекс задачи и её текущий статус.
- `D:\Projects\adms\src\apps\web\advertise-agency-landing-astro\docs\codex\tasks\fixed\2026\12\18\426-project-content-to-article.md` — карточка этой миграции.

## Примеры обновлённых типов

Публичный контракт заменяет плоский массив блоков обязательной статьёй:

```ts
// Было
export interface Project {
  id: number;
  title: string;
  description: string;
  content: ContentBlock[];
}

// Стало
import type { Article } from "@/types/features/articles/article";

export interface Project {
  id: number;
  category?: ProjectCategory | null;
  status: PublicationStatus;
  title: string;
  client: string;
  date?: string;
  description: string;
  article: Article;
}
```

Общий тип статьи сохраняет метаданные и упорядоченные блоки:

```ts
export interface Article {
  title: string;
  description: string;
  status: PublicationStatus;
  content: ContentBlock[];
}
```

Доступ к контенту проекта после миграции выполняется только через вложенную
статью:

```ts
const blocks: Project["article"]["content"] = project.article.content;
```

Итоговая runtime-форма для обоих источников:

```ts
{
  ...metadata,
  article: {
    title: metadata.title,
    description: metadata.description,
    status: metadata.status,
    content: resolvedBlocks,
  },
}
```

## Execution

- [x] Прочитать применимые правила и найти все обращения к старому контракту.
- [x] Переместить задачу из `backlog` в `todo` перед реализацией.
- [x] Обновить историю статусов и `.codex/TASKS.md`.
- [x] Обновить тип `Project` и итоговую Zod-схему проекта.
- [x] Обновить загрузчик проектов для одинаковой итоговой формы MDX и JSON.
- [x] Перевести все runtime-потребители на `project.article.content`.
- [x] Обновить fixtures, type-contract fixture и найденные тесты.
- [x] Проверить обязательный `article`, MDX/JSON блоки, пустой контент,
      недопустимые published-блоки и category/order-form правила.
- [x] Выполнить `pnpm format`.
- [x] Запустить затронутые unit/component/integration тесты.
- [x] Запустить `pnpm verify`.
- [x] Выполнить
      `rg -n "project\\.content|Project\\[\"content\"\\]" src tests`.
- [x] Проверить итоговый diff и заполнить Handoff.

## Acceptance

- [x] `Project` содержит обязательное `article: Article` и не содержит
      верхнеуровневое `content`.
- [x] MDX и JSON источники дают одинаковую итоговую форму `Project`.
- [x] Все потребители используют `project.article.content`.
- [x] Publication policy и order-form проверки сохраняют прежнее поведение.
- [x] Карточки и страница проекта отображают прежний контент.
- [x] Type-contract fixtures компилируются с новой моделью.
- [x] Затронутые unit/component/integration тесты проходят.
- [x] `pnpm verify` проходит полностью.
- [x] В актуальном коде и тестах нет обращений к старому
      `Project.content`.
- [x] Diff ограничен миграцией контракта проекта и необходимыми
      потребителями.

## Handoff

Реализация выполнена в текущем рабочем дереве. `Project` теперь содержит
обязательный `article: Article`; source-контракт MDX/JSON сохранён отдельно,
а оба пути разрешаются в одинаковый объект с метаданными статьи из метаданных
проекта. Zod-проверки, publication/order-form правила, карточки, страница,
каталог, fixtures и интеграционные тесты используют `article.content`.

Изменённые файлы перечислены выше в разделе «Задействованные файлы»; дополнительно
обновлены `src/components/features/articles/blocks/CatalogCardsBlock.test.ts`
и `src/content/features/catalog/pricing.test.ts`.

Проверки:

- `pnpm.cmd format` — успешно; encoding check прошёл для 93 файлов.
- Целевые Vitest-проверки — 8 файлов, 59 тестов успешно.
- `pnpm.cmd verify` — успешно: 244 Vitest-файла, 1325 тестов; 761 E2E-тест
  прошёл, 10 штатно пропущены; Astro, types, coverage, build и quality gates
  прошли.
- `rg -n "project\\.content|Project\[\"content\"\]" src tests` — совпадений нет.

Отдельная делегация не использовалась; основной агент выполнил реализацию,
проверки и финальный review последовательно.

Elapsed development time: unknown — сохранённая запись todo
(`2026-12-18T06:40:00+03:00`) позже fixed timestamp
(`2026-12-18T02:58:20+03:00`), поэтому длительность нельзя вычислить без
выдумывания данных.
