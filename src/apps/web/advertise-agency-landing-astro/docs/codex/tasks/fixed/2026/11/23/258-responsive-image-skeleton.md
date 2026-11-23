# 258 - Скелетон для отложенной загрузки изображений

- **Executor:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: fixed. Создана и завершена 2026-11-23.

Визуальный референс — [иконка Image из Lucide][image-icon].

![Референс скелетона изображения с пробегающим shimmer][image-preview]

## Scope

- Создать отдельный `ImageSkeleton.astro` рядом с
  [`ResponsiveImage.astro`][responsive-image] и показывать его только для
  `ResponsiveImage` с `loading="lazy"`.
- Использовать `data-image-state` родительского контейнера для управления
  скелетоном; сохранить текущие пропорции и поведение ошибки загрузки.
- Сделать shimmer с плавно движущейся полосой, появляющийся примерно через
  200 мс, по примеру [Next.js][next-shimmer]. При `prefers-reduced-motion:
  reduce` использовать неподвижную заливку.
- Скрыть скелетон от accessibility tree через `aria-hidden="true"` и не
  затрагивать `alt` или доступное сообщение об ошибке.

## Execution

- [x] Переместить задачу из `backlog` в `todo` и обновить `.codex/TASKS.md`.
- [x] Прочитать правила проекта и применить `astro-best-practices`,
  `frontend-design` и `ponytail`; исполнитель, тестировщик и ревьюер — Luna,
  `medium`, без делегирования.
- [x] Изучить `ResponsiveImage`, его callers, тесты и browser harness.
- [x] Реализовать отдельный скелетон и интеграцию с состояниями
  `ResponsiveImage`.
- [x] Запустить `pnpm check`, `pnpm lint`, `pnpm format:check` и
  `ResponsiveImage.test.ts`/`ImageSkeleton.test.ts`.
- [x] Проверить в браузере узкий и широкий viewport, eager/lazy, успешную и
  неуспешную загрузку, задержку около 200 мс и reduced motion.
- [x] Просмотреть полный diff, сверить acceptance и записать результаты в
  Handoff.

## Acceptance

- [x] Для загружаемого lazy-изображения скелетон сохраняет пропорции и
  появляется примерно через 200 мс, пока изображение не загрузится.
- [x] Скелетон не показывается для eager-изображения; текущая геометрия и
  альтернативный текст изображения сохраняются.
- [x] После успешной загрузки скелетон скрывается, а изображение занимает
  зарезервированную рамку.
- [x] При ошибке скелетон скрывается; доступное сообщение об ошибке и рамка
  изображения остаются видимыми.
- [x] При `prefers-reduced-motion: reduce` shimmer отключён, заливка статична,
  а skeleton не добавляет доступное имя или объявление.
- [x] Требуемые проверки и responsive browser checks пройдены; результаты и
  проверенные сценарии записаны в Handoff.

## Handoff

`ResponsiveImage` теперь включает декоративный `ImageSkeleton` только для
lazy-изображений. Shimmer начинается после 200 мс; reduced motion показывает
неподвижную заливку. Существующие состояния загрузки скрывают skeleton после
успеха и при ошибке, не меняя зарезервированную рамку или fallback.

Проверки пройдены:

- `pnpm exec vitest run src/components/ui/media/ResponsiveImage.test.ts
  src/components/ui/media/ImageSkeleton.test.ts`: 5/5.
- `pnpm check`: 465 файлов, 0 errors, 0 warnings, 0 hints; `check:style`
  прошёл для 4 изменённых отслеживаемых файлов.
- `pnpm lint` и `pnpm format:check` прошли.
- Chromium browser acceptance на 390 и 1280 px: lazy/eager, появление после
  200 мс, отсутствие сдвига геометрии, успешная и ошибочная загрузка,
  reduced motion. Проверки выполнены через установленный Playwright API после
  того, как CLI daemon не открыл сессию в sandbox.
- `git diff --check` прошёл; полный diff и ссылки задачи проверены.

Полная verification-последовательность проекта и browser matrix по трём
движкам не запускались: задача требовала только указанные focused checks и
Chromium сценарии.

[responsive-image]: ../../../../../../../src/components/ui/media/ResponsiveImage.astro
[image-icon]: https://lucide.dev/icons/image
[image-preview]:
  https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/image.svg
[next-shimmer]: https://image-component.nextjs.gallery/shimmer
