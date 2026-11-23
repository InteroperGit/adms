# 125 — Ручное управление каруселью и reduced motion

Дата: 2026-10-19. Статус: completed. Модель: `gpt-6-luna`; effort: medium.
Зависимости: 122. План:
[e2e test suite](../../../../plan/20261019_e2e-test-suite-plan.md).

## Обязательные правила

Сначала прочитай `AGENTS.md` и `docs/rules/development/rules/*.md`. Для чтения Astro
используй обязательный `astro-best-practices`. Один запуск выполняет только эту
задачу. Production-код не менять. Если новый сценарий выявляет дефект, верни
воспроизведение координатору; не ослабляй проверку. При незавершённой проверке
статус не completed.

Все spec импортируют test/expect из `./fixtures`. Только origin
http://127.0.0.1:4327; отправки только route.fulfill. Runtime `data/content/` не
трогать; данные только versioned fixtures. Строки кода до 80 символов. Без
waitForTimeout, force:true и skip. Playwright сам собирает и запускает preview;
dev server не нужен. Команды выполняются из корня приложения и последовательно
из-за порта 4327.

## Прочитать

- `tests/e2e/fixtures.ts`
- `tests/e2e/carousel.spec.ts`
- `src/components/ui/image-carousel.ts`
- `src/components/ui/ImageCarousel.astro`
- `tests/fixtures/content/site/config/offers.json`

Другие задачи и весь план не нужны для исполнения этого шага.

## Создать

Нет.

## Изменить или удалить

- `tests/e2e/carousel.spec.ts`

Это полный разрешённый список изменений. Статусы плана, TASKS и перенос в fixed
после приёмки оформляет координатор, чтобы не было конфликтов.

## Шаги

1. Используй #offers-carousel и три существующих слайда. Закрой cookie banner.

2. Проверь next, previous, переход последнего к первому и кнопки .carousel-dot.
   Активен ровно один слайд; у соответствующей точки aria-current=true.

3. На неактивных слайдах проверь aria-hidden=true и DOM property inert=true. Это
   проверка реального ограничения фокуса браузером; дополнительно Tab не должен
   попасть в скрытый CTA.

4. Проверь активацию стрелки клавишей Enter после focus и изменение
   [role=status] после ручного выбора.

5. Сохрани reducedMotion=reduce до goto; ручное управление доступно, слайды
   меняются.

6. Автовращение и паузы уже покрываются таймерами в colocated
   image-carousel.test.ts. Не добавляй ожидания реальных интервалов в этот шаг.

## Проверка

```sh
pnpm test:e2e tests/e2e/carousel.spec.ts --project=chromium
```

Проверка запускается после изменений. Если браузеры ещё не установлены, следуй
`docs/rules/development/browser-coverage.md`; не обходи permissions. Не запускай
параллельно другой e2e процесс на порту 4327.

## Готово, когда

- [x] Выполнены все шаги.
- [x] Ручная навигация, inert, announcement и reduced motion проверяются на
      собранной странице.
- [x] Указанная команда завершилась успешно.
- [x] Изменены только разрешённые файлы.

## Что вернуть координатору

Список изменённых путей, число/результат тестов, выполненную команду, оставшиеся
дефекты и путь к trace при ошибке.

## Результат

- Изменён `tests/e2e/carousel.spec.ts`.
- Chromium: 3 теста пройдены командой из раздела «Проверка».
- Дефекты не обнаружены; trace не создавался.
