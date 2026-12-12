// Static field, choice and group configuration for the lettering inquiry.
export const fields = [
  {
    name: "name",
    label: "Ваше имя",
    type: "text",
    required: true,
    autocomplete: "name",
    limit: 120,
  },
  {
    name: "phone",
    label: "Телефон",
    type: "tel",
    required: true,
    autocomplete: "tel",
    limit: 40,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: false,
    autocomplete: "email",
    limit: 254,
  },
  {
    name: "company",
    label: "Компания",
    type: "text",
    required: false,
    autocomplete: "organization",
    limit: 120,
  },
  {
    name: "signText",
    label: "Текст вывески",
    type: "text",
    required: false,
    autocomplete: "off",
    limit: 300,
  },
  {
    name: "widthCm",
    label: "Общая ширина, см",
    type: "number",
    required: false,
    autocomplete: "off",
    limit: undefined,
  },
  {
    name: "letterHeightCm",
    label: "Высота букв, см",
    type: "number",
    required: false,
    autocomplete: "off",
    limit: undefined,
  },
  {
    name: "address",
    label: "Адрес установки",
    type: "text",
    required: false,
    autocomplete: "street-address",
    limit: 300,
  },
  {
    name: "facade",
    label: "Материал и цвет фасада",
    type: "text",
    required: false,
    autocomplete: "off",
    limit: 300,
  },
  {
    name: "deadline",
    label: "Желаемый срок",
    type: "date",
    required: false,
    autocomplete: "off",
    limit: undefined,
  },
  {
    name: "budget",
    label: "Ориентир по бюджету, ₽",
    type: "number",
    required: false,
    autocomplete: "off",
    limit: undefined,
  },
  {
    name: "fileLink",
    label: "Ссылка на логотип или фото фасада",
    type: "url",
    required: false,
    autocomplete: "url",
    limit: 2000,
  },
] as const;

export const choices = [
  {
    name: "lighting",
    label: "Подсветка",
    options: [
      ["advice", "Нужна помощь с выбором"],
      ["front", "Лицевая подсветка"],
      ["halo", "Контражур"],
      ["combined", "Комбинированная"],
    ],
  },
  {
    name: "installation",
    label: "Нужен ли монтаж?",
    options: [
      ["advice", "Нужно обсудить"],
      ["yes", "Да"],
      ["no", "Нет"],
    ],
  },
  {
    name: "power",
    label: "Питание рядом с вывеской",
    options: [
      ["unknown", "Нужно проверить на замере"],
      ["available", "Есть"],
      ["needed", "Нужно подвести"],
    ],
  },
  {
    name: "contactMethod",
    label: "Как с вами связаться?",
    options: [
      ["phone", "По телефону"],
      ["email", "По email"],
    ],
  },
] as const;

export const groups = [
  {
    title: "Вывеска",
    names: ["signText", "widthCm", "letterHeightCm", "lighting", "fileLink"],
  },
  {
    title: "Монтаж и сроки",
    names: ["address", "facade", "installation", "power", "deadline", "budget"],
  },
  {
    title: "Дополнительные контакты",
    names: ["contactMethod", "email", "company"],
  },
];
