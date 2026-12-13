// @vitest-environment node
import { expect, it } from "vitest";
import ServicesCatalog from "@/components/features/services/ServicesCatalog.astro";
import { render } from "@tests/helpers/render";

const ids = [
  "interernye-logotipy",
  "vyveski",
  "soglasovanie-vyvesok",
  "upakovka-i-zapusk-biznesa",
];
const items = ids.map((id) => ({
  id,
  title: id,
  description: `Description ${id}`,
  href: `/services/${id}/`,
  variant: "dark",
  titleSize: "small",
  width: id === "upakovka-i-zapusk-biznesa" ? 12 : 5,
  height: 1,
  cardStyle: "text",
  layout: id === "upakovka-i-zapusk-biznesa" ? "action-right" : "action-bottom",
  actionStyle: id === "upakovka-i-zapusk-biznesa" ? "filled" : "ghost",
  action: { label: "Details", href: `/services/${id}/` },
}));
const props = {
  empty: "Empty",
  columns: 12,
  rowHeight: 18,
  headingLevel: 2 as const,
};

it("preserves page order and gives each article one named link", async () => {
  const body = await render(ServicesCatalog, { ...props, items });
  const cards = [...body.querySelectorAll("article")];
  expect(cards.map((card) => card.querySelector("h2")?.textContent)).toEqual([
    "interernye-logotipy",
    "vyveski",
    "soglasovanie-vyvesok",
    "upakovka-i-zapusk-biznesa",
  ]);
  for (const card of cards) {
    const name = card.querySelector("h2")?.textContent;
    expect(card.querySelectorAll("a")).toHaveLength(1);
    expect(card.querySelector("a")).toHaveTextContent("Details");
    expect(card.querySelector("a")?.textContent?.trim()).toBe("Details");
    expect(card.querySelector("a")).toHaveAttribute(
      "href",
      `/services/${name}/`,
    );
    expect(card.querySelector("ul, img")).toBeNull();
  }
  expect(cards[0].querySelector(".content")).toHaveClass(
    "content--action-bottom",
  );
  expect(cards.at(-1)?.querySelector(".content")).toHaveClass(
    "content--action-right",
  );
  expect(cards.at(-1)?.querySelector(".action--filled")).toBeInTheDocument();
});

it("uses the card settings supplied by the page", async () => {
  const body = await render(ServicesCatalog, {
    ...props,
    items: [
      {
        ...items[0],
        variant: "light",
        cardStyle: "link",
        layout: "content-bottom",
        actionStyle: "filled",
      },
    ],
  });
  expect(body.querySelector("article")).toHaveClass("card--light");
  expect(body.querySelector("h2")).toHaveTextContent(items[0].title);
  expect(body.querySelector(".content")).toHaveClass("content--content-bottom");
  expect(body.querySelector(".card-link")).toBeNull();
  expect(body.querySelectorAll("article a")).toHaveLength(1);
  expect(body.querySelector(".action")).toHaveAttribute("href", items[0].href);
  expect(body.querySelector(".action")).toHaveClass("action--filled");
});

it("renders an empty message and allows services without a route", async () => {
  const empty = await render(ServicesCatalog, { ...props, items: [] });
  expect(empty).toHaveTextContent("Empty");
  expect(empty.querySelector("article")).toBeNull();
  const body = await render(ServicesCatalog, {
    ...props,
    items: [{ ...items[0], href: undefined, action: undefined }],
  });
  expect(body.querySelector("article a")).toBeNull();
});

it("uses an individual action label when supplied", async () => {
  const body = await render(ServicesCatalog, {
    ...props,
    items: [
      { ...items[0], action: { label: "Open service", href: items[0].href } },
    ],
  });
  expect(body.querySelector(".action")).toHaveTextContent("Open service");
});
