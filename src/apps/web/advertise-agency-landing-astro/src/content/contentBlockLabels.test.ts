// The authoring vocabulary covers exactly the current discriminated union.
import { expect, it } from "vitest";
import { buildContentBlocks } from "../../tests/helpers/fixtures";
import { contentBlockTypeLabels } from "./contentBlockLabels";
import linkCard from "../../tests/fixtures/content/linkCard.json";
import catalogCard from "../../tests/fixtures/content/catalogCards.json";
import download from "../../tests/fixtures/content/download.json";
import faq from "../../tests/fixtures/content/faq.json";

it("provides the expected Russian label for every fixture block type", () => {
  expect(Object.keys(contentBlockTypeLabels).sort()).toEqual(
    [...buildContentBlocks(), catalogCard, linkCard, faq, download]
      .map((block) => block.type)
      .sort(),
  );
  expect(contentBlockTypeLabels).toEqual({
    "table-of-contents": "Содержание",
    heading: "Заголовок",
    paragraph: "Текст",
    "ordered-list": "Нумерованный список",
    "unordered-list": "Маркированный список",
    table: "Таблица",
    chart: "График",
    image: "Изображение",
    "image-gallery": "Галерея изображений",
    video: "Видео",
    download: "Скачивание файла",
    "order-form": "Форма заказа",
    quote: "Цитата",
    callout: "Врезка",
    faq: "Вопросы и ответы",
    "catalog-cards": "Карточка каталога",
    "link-card": "????????-??????",
    footnote: "Сноска",
  });
});
