# 303 — Вопросы и ответы в статье

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

Очередь: Вторая очередь

## Scope

- Блок `faq` из непустого списка пар «вопрос — ответ». Общий компонент
  `src/components/features/faq/Faq.astro` получает данные через `items`.

- Для изменения блока используйте `src/types/contentBlocks.ts`,
`src/validation/contentBlocks.ts`, `src/content/mdxBlocks.mjs`,
`src/components/features/articles/ContentBlocks.astro` и
`src/validation/policies/blockPublication.ts`. Примеры и тестовые данные храните
  в `tests/fixtures/content/`.

- Создать отдельный компонент
  `src/components/features/articles/blocks/FaqBlock.astro` как контейнер для
  общего `Faq.astro`; секция `FaqSection.astro` передаёт данные главной.

## Execution

- [x] Принять непустые строки вопроса и ответа. Отрисовать один `Disclosure` на
      пару. Сохранить редакторский порядок и оставить пункты закрытыми при
      загрузке.
- [x] Добавить пример с двумя вопросами и проверку пустого массива и пустого
      ответа.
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
      для визуальной проверки. Вставить два вопроса с ответами, основанными на
      тексте проекта. Проверить раскрытие и закрытие каждого ответа. Сохранить
      статус публикации, существующие права и остальные блоки статьи. Если для
      примера недостаёт подтверждённых данных, записать конкретный недостающий
      материал в Handoff и оставить пункт открытым.

## Acceptance

- [x] Запустить `pnpm verify:content` после правки статьи. Открыть
      `/projects/2/` через локальный `pnpm dev` и проверить внешний вид на
      ширине телефона и компьютера. Указать в Handoff место примера и результат
      просмотра.

- [x] Читатель раскрывает ответы мышью и клавиатурой. Текст доступен без
      дополнительного клиентского кода блока.
- [x] Пустой список и неполные пары отклоняются.
- [x] Проверки и примеры охватывают штатные точки входа и совместимость с
      прежними данными. Результаты записаны в Handoff.

## Handoff

- Реализация: `src/components/features/faq/`, `FaqSection.astro`,
  `FaqBlock.astro`, `ContentBlocks.astro`, типы, схема, метки и MDX-компилятор;
  примеры MDX и JSON в `tests/fixtures/content/`. Без делегирования, Codex GPT-6.
- В `data/content/data/articles/projects/2.mdx` добавлены два вопроса после
  блока «История проекта»; ответы повторяют существующий текст проекта.
- 51 целевой тест Vitest, `test:content-blocks`, `test:publication-policy`,
  `test:types`, `verify:content`, `verify:boundaries`, `verify:component-tests`,
  `format:check`, `lint`, `check`, `build`, `verify:quality` и `git diff --check`
  прошли. Полные наборы тестов и `pnpm verify` не запускались согласно задаче.
- Chromium: `/projects/2/` на 390 и 1440 px, оба ответа открыты мышью и
  закрыты Enter; снимки `output/303/faq-390.png` и `faq-1440.png` просмотрены.
  Проверка не подтверждает поведение экранного диктора или других браузеров.
- Context7: документация Astro по `Astro.props`; версия 7.4.12 не
  индексирована, предоставлена текущая документация.
