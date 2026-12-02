# 345 — Декомпозиция CylinderCarousel и общие точки каруселей

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Статус: fixed по запросу пользователя; полные тесты и coverage не запускались.

## Scope

- Упростить `CylinderCarousel` и его браузную логику, сохранив публичные
  props, поведение, оформление и доступность существующих каруселей.
- Использовать общий `CarouselDots` для CylinderCarousel и ImageCarousel;
  сохранить название `CarouselDots`, поскольку компонент отвечает за точки,
  а не за всю навигацию со стрелками.
- Разделить расчёт геометрии слайдов и обработку жестов на самостоятельные
  ответственности без второго источника состояния карусели.
- Рассмотреть вынос autoplay после основных изменений; выделять его только
  если это упрощает код и позволяет сохранить явное владение состоянием.
- Учесть текущее состояние [задачи 327](327-responsive-image-styles.md):
  она меняет стили `CarouselDot` и CylinderCarousel. Не перезаписывать её
  изменения и согласовать итоговые CSS-переменные и проверки.
- Не вводить новый общий компонент стрелок и точек `CarouselNavigation` без
  существующего второго потребителя с тем же составом и расположением.

## Execution

Роли выполняются последовательно, без обязательного делегирования. Применить
`ponytail` и `astro-best-practices`; перед изменениями изучить затронутые
компоненты, runtime, тесты, правила и состояние задачи 327.

- [x] Проверить актуальные контракты `CarouselDots`, `CarouselDot`,
      CylinderCarousel и ImageCarousel, включая их CSS и браузные селекторы.
- [x] Отвязать `CarouselDots` от типа изображения: передавать данные или
      количество маркеров, подпись группы и при необходимости связи со
      слайдами. Сохранить доступные имена и поведение ImageCarousel.
- [x] Рендерить точки CylinderCarousel на сервере по известному числу слайдов;
      убрать шаблон, клонирование и запасное создание точек в runtime.
      Сохранить кнопки при ручной навигации, пассивные индикаторы без неё,
      скрытие контролов до инициализации и для единственного слайда.
- [x] Убрать специальный `runtimeManaged` из `CarouselDot`, если он больше
      не нужен; обновить потребителей и тесты. Сохранить привязку обработчиков,
      `aria-current`, подписи и существующие CSS-состояния точек.
- [x] Оставить позиционирование группы точек в каруселях-владельцах; сохранить
      размеры областей нажатия, перенос строк и параметры оформления.
- [x] Выделить расчёт ширины, отступов и циклических позиций слайдов из
      обновления DOM. Покрыть два слайда, соседние превью, границы viewport,
      переход через край и изменение размеров; не менять геометрию и анимацию.
- [x] Выделить обработку pointer-жестов в локальный модуль с callback для
      смещения и завершения жеста. Оставить индекс и переходы у карусели;
      сохранить вертикальную прокрутку, интерактивное содержимое, отмену
      жеста, pointer capture и очистку обработчиков.
- [x] Оценить оставшуюся логику autoplay. При полезном упрощении выделить её
      вместе с таймером и условиями паузы; иначе оставить рядом с runtime и
      записать причину в Handoff. Сохранить реакцию на видимость документа и
      viewport, фокус, наведение, reduced motion, движение и удаление элемента.
- [x] Обновить colocated тесты компонентов и модулей и выполнить адресные
      проверки; после правок выполнить `pnpm format` перед тестами.
- [x] Проверить состояние и изоляцию нескольких экземпляров, повторное
      подключение, клавиатуру, объявления и отключение JavaScript; выполнить
      адресные браузерные проверки в затронутых движках и размерах экрана.
- [ ] Проверить итоговый diff и выполнить необходимые финальные проверки по
      правилам проекта. Зафиксировать команды, результаты, незавершённые
      проверки и замечания в Handoff; отмечать пункты сразу после выполнения.

## Acceptance

- [x] Обе карусели используют общий `CarouselDots`; точки CylinderCarousel
      присутствуют в серверной разметке и не создаются клонированием в runtime.
- [x] Выбор точек, стрелки, клавиатура, жесты, автоматическое переключение,
      доступные имена, объявления и состояния фокуса сохранены.
- [x] Положение и анимация слайдов и точек сохранены на разных размерах
      экрана, включая два слайда и циклические переходы через край.
- [x] Отдельные экземпляры не влияют друг на друга; обработчики, наблюдатели
      и таймеры корректно очищаются при удалении и повторном подключении.
- [ ] Адресные и обязательные финальные проверки пройдены, результаты и
      обзор изменений записаны в Handoff.

## Handoff

Shared dots, geometry and gestures extracted. Autoplay remains with runtime because its timer and pause conditions depend on transitions. The public option is `showIndicators`; offer carousel labels are configured in offers content and validated, including announcement placeholders. Existing runtime content must provide the new `labels` object.

After `pnpm format`, focused Vitest checks for both carousel implementations, offers components and offers validation passed (72 tests); the runtime test also checks isolated instances, announcements and reconnection. `pnpm exec playwright test tests/e2e/media/carousel.spec.ts` passed (36 tests across Chromium, Firefox and WebKit). `pnpm lint`, `pnpm build`, `pnpm verify:component-tests`, `pnpm check`, `pnpm test:types`, `pnpm verify:content`, `pnpm verify:boundaries` and `git diff --check` passed. Final diff reviewed.

The missing loading policies on social icons were fixed. The lead-image check now identifies high-priority images by `fetchpriority`, allowing other eager images while still requiring eager loading for the lead. `node --test scripts/verifyLeadImageQuality.test.mjs`, focused social component tests (4 passed), focused ESLint, `pnpm build` and `pnpm verify:quality` (39 routes) passed. Archived in fixed at the user's explicit request; the full test and coverage suites and full verification were not run, so the final verification and acceptance items remain unchecked.
