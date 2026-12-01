import type { ContentBlock } from "../types/contentBlocks";

/** Russian names for content block types in authoring interfaces. */
export const contentBlockTypeLabels: Record<ContentBlock["type"], string> = {
  heading: "Заголовок",
  "table-of-contents": "Содержание",
  paragraph: "Текст",
  "ordered-list": "Нумерованный список",
  "unordered-list": "Маркированный список",
  table: "Таблица",
  chart: "График",
  image: "Изображение",
  "image-gallery": "Галерея изображений",
  download: "Скачивание файла",
  video: "Видео",
  "order-form": "Форма заказа",
  quote: "Цитата",
  callout: "Врезка",
  faq: "Вопросы и ответы",
  "catalog-cards": "Карточка каталога",
  "link-card": "????????-??????",
  footnote: "Сноска",
};
