# 302 — Карточка-ссылка и призыв к действию

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed  
Очередь: Первая очередь

## Scope

Один блок `link-card` с заголовком, коротким описанием по желанию, внутренней ссылкой и вариантом `link` или `cta`.

Для изменения блока используйте `src/types/contentBlocks.ts`, `src/validation/contentBlocks.ts`, `src/content/mdxBlocks.mjs`, `src/components/features/articles/ContentBlocks.astro` и `src/validation/policies/blockPublication.ts`. Примеры и тестовые данные храните в `tests/fixtures/content/`.

- Create `src/components/features/articles/blocks/CtaCard.astro` as a separate component. The CTA follows `output/claude_code/cta01.png`: an accent-colored rounded panel, prominent heading, optional description, contrasting button and decorative circles. Provide an optional `heading` distinct from the action title and adapt the layout to narrow screens; keep the card centered and limited to approximately 27.33rem in width on tablet and desktop, with the reference proportions and contents reduced approximately 1.5 times while retaining a 44px action target.

## Execution

- [x] Посмотреть существующие `Link.astro` и `Button.astro`. Для CTA оформить ссылку как кнопку с понятной подписью. Проверить действующий маршрут или якорь формы и контактов по страницам проекта.
- [x] Задействовать проверку внутренних URL проекта. Сохранить один элемент навигации на карточку, доступный с клавиатуры.
- [x] Добавить сфокусированные проверки и редакторский пример для MDX и JSON. Запустить `pnpm test:content-blocks`, `pnpm test:publication-policy`, `pnpm test:content-catalog` и `pnpm check`. Для визуального изменения проверить узкий экран, а для интерактивного блока — клавиатуру. Применить дополнительные проверки из [verification.md](../../rules/verification.md) по итоговому diff.
- [x] Просмотреть итоговый diff и записать в Handoff затронутые файлы, модель, команды, результаты и оставшиеся ограничения.

- [x] Обновить существующую статью `data/content/data/articles/projects/2.mdx` для визуальной проверки. Добавить CTA «Обсудить задачу» перед существующим блоком заказа. Проверить переход к форме, если её якорь доступен, либо к контактам. Сохранить статус публикации, существующие права и остальные блоки статьи. Если для примера недостаёт подтверждённых данных, записать конкретный недостающий материал в Handoff и оставить пункт открытым.

## Acceptance

- [x] Запустить `pnpm verify:content` после правки статьи. Открыть `/projects/2/` через локальный `pnpm dev` и проверить внешний вид на ширине телефона и компьютера. Указать в Handoff место примера и результат просмотра.

- [x] Оба варианта ведут на заданную страницу или существующий якорь. CTA не создаёт дополнительной формы.
- [x] Внешние и небезопасные адреса отклоняются. У ссылки есть понятное имя и видимый фокус.
- [x] Проверки и примеры охватывают штатные точки входа и совместимость с прежними данными. Результаты записаны в Handoff.

## Handoff

Implemented the separate `CtaCard.astro` component, content types and validation,
MDX registration and article rendering, labels, JSON/MDX fixtures and tests.
The existing project article `data/content/data/articles/projects/2.mdx` contains
an example linking to `#order-form`. The card follows the supplied reference,
is centered at up to 27.33rem, and has a separate optional heading.

The address and phone in the header use theme colors; their dark-theme icons
have primary-color borders. Browser checks at 390 and 1440 pixels confirmed the
layout and keyboard navigation to the form; dark-theme colors were inspected.

Passed: content block, publication policy and catalog fixtures, content
invariants, Astro check, type contracts, lint, format, full Vitest coverage with
`--maxWorkers=2 --testTimeout=30000`, coverage thresholds, build and built
quality, and `pnpm test:e2e` (577 passed, 8 skipped across Chromium, Firefox and
WebKit). Default `pnpm verify` encountered a test timeout under load; the same
coverage suite passed with reduced parallelism and the remaining gates passed
separately. The final diff was reviewed and `git diff --check` passed.
Primary agent: GPT-6; no delegation.
