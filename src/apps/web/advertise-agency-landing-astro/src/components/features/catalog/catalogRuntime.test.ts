// Isolated documents exercise real catalog initialization and browser state.
// @vitest-environment node
import { JSDOM } from "jsdom";
import { fireEvent } from "@testing-library/dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// prettier-ignore
import fixture from
  "@site-data/catalog/projectCatalogRuntime.json";

describe("catalog matching", () => {
  it("normalizes Russian letters, case, and whitespace", async () => {
    const { normalizeSearch } =
      await import("@/components/features/catalog/catalogRuntime");
    expect(normalizeSearch(" \tЁЛКА\n Световая  ")).toBe("елка световая");
    expect(normalizeSearch(" \n\t ")).toBe("");
  });

  it("requires every query word but permits any word order", async () => {
    const { matchesSearch } =
      await import("@/components/features/catalog/catalogRuntime");
    expect(matchesSearch("Ёлка Световая вывеска", "ВЫВЕСКА елка")).toBe(true);
    expect(matchesSearch("Alpha bright sign", "sign alpha")).toBe(true);
    expect(matchesSearch("Alpha bright sign", "alpha missing")).toBe(false);
    expect(matchesSearch("", "alpha")).toBe(false);
    expect(matchesSearch("", "  ")).toBe(true);
  });

  it("filters records without mutation or reordering", async () => {
    const { filterCatalog } =
      await import("@/components/features/catalog/catalogRuntime");
    const records = fixture.records.map((record) => ({
      category: record.category ?? "",
      searchText: record.searchText ?? "",
    }));
    const original = structuredClone(records);
    expect(filterCatalog(records, "alpha", "signs")).toEqual([records[2]]);
    expect(filterCatalog(records, "", "letters")).toEqual([records[1]]);
    expect(filterCatalog(records, "alpha", "")).toEqual([
      records[1],
      records[2],
    ]);
    expect(filterCatalog(records, "", "unknown")).toEqual([]);
    expect(filterCatalog(records, "missing", "signs")).toEqual([]);
    expect(records).toEqual(original);
  });
});

describe("catalog browser state", () => {
  let dom: JSDOM;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.resetModules();
    // A fresh window owns every listener, history entry, and storage value.
    // Closing it prevents module auto-initialization leaking to another test.
    dom = new JSDOM("", { url: "https://catalog.example.test/projects/" });
    vi.stubGlobal("window", dom.window);
    vi.stubGlobal("document", dom.window.document);
    vi.stubGlobal("Element", dom.window.Element);
  });

  afterEach(() => {
    dom.window.close();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function markup(count = 24, pageSize = "2") {
    document.body.innerHTML = `
      <section data-catalog data-catalog-base-path="/projects/"
        data-catalog-page-size="${pageSize}">
        <form data-catalog-controls hidden>
          <input name="q">
          <select name="category"><option value="">All</option></select>
        </form>
        <div data-catalog-count><span data-catalog-count-value></span></div>
        <section data-catalog-search-empty hidden>
          <button type="button" data-catalog-reset>Reset</button>
        </section>
        <div data-catalog-results tabindex="-1"></div>
        <nav data-catalog-pagination
          data-pagination-first="Первая страница"
          data-pagination-last="Последняя страница"
          data-pagination-page="Страница {page}">
          <a data-catalog-previous aria-label="Назад"><span>Назад</span></a>
          <span data-catalog-page-count></span>
          <div data-catalog-pages></div>
          <a data-catalog-next aria-label="Вперёд"><span>Вперёд</span></a>
        </nav>
      </section>`;
    const form = document.querySelector("form")!;
    const input = document.querySelector("input")!;
    const category = document.querySelector("select")!;
    const pagination = document.querySelector<HTMLElement>("nav")!;
    const results = document.querySelector<HTMLElement>(
      "[data-catalog-results]",
    )!;
    fixture.categories.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      category.append(option);
    });
    const cards = Array.from({ length: count }, (_, index) => {
      const record = fixture.records[index % fixture.records.length];
      const card = document.createElement("article");
      card.setAttribute("data-catalog-item", "");
      if (record.category) {
        card.dataset.category = record.category;
      }
      if (record.searchText) {
        card.dataset.search = record.searchText;
      }
      const link = document.createElement("a");
      link.href = `/projects/synthetic-project-${index + 1}/`;
      // Nested targets verify delegated clicks from card contents.
      link.innerHTML = "<span>Project</span>";
      card.append(link);
      results.append(card);
      return card;
    });
    return {
      form,
      input,
      category,
      cards,
      results,
      pagination,
      count: document.querySelector("[data-catalog-count-value]")!,
      empty: document.querySelector<HTMLElement>(
        "[data-catalog-search-empty]",
      )!,
      reset: document.querySelector<HTMLButtonElement>("[data-catalog-reset]")!,
    };
  }

  async function start(url = "/projects/", count = 24, pageSize = "2") {
    window.history.replaceState(null, "", url);
    const elements = markup(count, pageSize);
    await import("@/components/features/catalog/catalogRuntime");
    return elements;
  }

  it("restores results focus for keyboard returns", async () => {
    vi.stubGlobal("sessionStorage", dom.window.sessionStorage);
    sessionStorage.setItem("project-catalog-return-focus", "keyboard");
    const elements = await start("/projects/#catalog-results");
    expect(document.activeElement).toBe(elements.results);
    expect(sessionStorage.getItem("project-catalog-return-focus")).toBeNull();
  });

  function visible(cards: HTMLElement[]) {
    return cards.flatMap((card, index) => (card.hidden ? [] : [index]));
  }

  function link(label: string) {
    return document.querySelector<HTMLAnchorElement>(
      `a[aria-label="${label}"]`,
    )!;
  }

  it("initializes only this document without inherited state", async () => {
    const elements = await start();
    expect(elements.form.hidden).toBe(false);
    expect(elements.input.value).toBe("");
    expect(visible(elements.cards)).toEqual([0, 1]);
    expect(elements.count.textContent).toBe("24");
    expect(elements.empty.hidden).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each(["0", "-1", "1.5", "bad", ""])(
    "keeps the fallback HTML for invalid page size %s",
    async (size) => {
      const elements = await start("/projects/", 4, size);
      expect(elements.form.hidden).toBe(true);
      expect(visible(elements.cards)).toEqual([0, 1, 2, 3]);
    },
  );

  it("does nothing on pages with incomplete catalog markup", async () => {
    document.body.innerHTML = "<form data-catalog-controls hidden></form>";
    await import("@/components/features/catalog/catalogRuntime");
    expect(document.querySelector("form")?.hidden).toBe(true);
  });

  it("preserves static pagination, query and hash on entry", async () => {
    const url = "/projects/page/2/?keep=1&page=10#results";
    const elements = await start(url);
    expect(visible(elements.cards)).toEqual([2, 3]);
    expect(
      window.location.pathname + window.location.search + window.location.hash,
    ).toBe(url);
    expect(link("Вперёд").getAttribute("href")).toBe(
      "/projects/page/3/?keep=1#results",
    );
  });

  it("restores initial filters and clamps an out-of-range page", async () => {
    const elements = await start(
      "/projects/page/999/?q=alpha&category=signs&keep=1#results",
    );
    expect(elements.input.value).toBe("alpha");
    expect(elements.category.value).toBe("signs");
    expect(visible(elements.cards)).toEqual([18, 22]);
    expect(elements.count.textContent).toBe("6");
    expect(window.location.pathname).toBe("/projects/page/3/");
    expect(window.location.search).toBe("?keep=1&q=alpha&category=signs");
    expect(window.location.hash).toBe("#results");
  });

  it.each(["-2", "junk", "0", "1e999"])(
    "uses page one for invalid initial page %s",
    async (page) => {
      const elements = await start(`/projects/?page=${page}`);
      expect(visible(elements.cards)).toEqual([0, 1]);
    },
  );

  it("drops unknown categories without losing other params", async () => {
    const elements = await start("/projects/?category=unknown&keep=1");
    expect(elements.category.value).toBe("");
    expect(elements.count.textContent).toBe("24");
    expect(window.location.search).toBe("?keep=1");
  });

  it("selects all categories when history contains an unknown category", async () => {
    const elements = await start("/projects/?category=signs", 4);
    window.history.pushState(null, "", "/projects/?category=unknown");
    window.dispatchEvent(new dom.window.PopStateEvent("popstate"));
    expect(elements.category.value).toBe("");
    expect(elements.category.selectedIndex).toBe(0);
    expect(elements.count.textContent).toBe("4");
  });

  it("ignores numeric legacy page queries when choosing visible cards", async () => {
    const elements = await start("/projects/?page=3", 8);
    expect(visible(elements.cards)).toEqual([0, 1]);
    expect(link("Вперёд").getAttribute("href")).toBe("/projects/page/2/");
  });

  it("debounces input and replaces URL after the last edit", async () => {
    const elements = await start("/projects/page/3/?keep=1#results");
    const replace = vi.spyOn(window.history, "replaceState");
    const push = vi.spyOn(window.history, "pushState");
    elements.input.value = "no match";
    fireEvent.input(elements.input);
    await vi.advanceTimersByTimeAsync(200);
    expect(visible(elements.cards)).toEqual([4, 5]);
    elements.input.value = "  еЛКА  ";
    fireEvent.input(elements.input);
    await vi.advanceTimersByTimeAsync(249);
    expect(replace).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(elements.count.textContent).toBe("6");
    expect(visible(elements.cards)).toEqual([0, 4]);
    expect(new URLSearchParams(window.location.search).get("q")).toBe("еЛКА");
    expect(window.location.pathname).toBe("/projects/");
    expect(window.location.hash).toBe("#results");
    expect(replace).toHaveBeenCalledTimes(1);
    expect(push).not.toHaveBeenCalled();
  });

  it("combines filters, submits immediately and resets", async () => {
    const elements = await start("/projects/?keep=1");
    const push = vi.spyOn(window.history, "pushState");
    elements.input.value = "Alpha";
    fireEvent.input(elements.input);
    fireEvent.change(elements.category, { target: { value: "signs" } });
    expect(elements.count.textContent).toBe("6");
    expect(visible(elements.cards)).toEqual([2, 6]);
    expect(push).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    elements.input.value = "not found";
    fireEvent.input(elements.input);
    expect(fireEvent.submit(elements.form)).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
    expect(elements.count.textContent).toBe("0");
    expect(elements.empty.hidden).toBe(false);
    expect(elements.pagination.hidden).toBe(true);
    expect(visible(elements.cards)).toEqual([]);
    fireEvent.click(elements.reset);
    expect(elements.input.value).toBe("");
    expect(elements.category.value).toBe("");
    expect(elements.empty.hidden).toBe(true);
    expect(elements.count.textContent).toBe("24");
    expect(document.activeElement).toBe(elements.input);
    expect(window.location.search).toBe("?keep=1");
  });

  it("does not create history entries for an unchanged state", async () => {
    const elements = await start();
    const push = vi.spyOn(window.history, "pushState");
    fireEvent.submit(elements.form);
    fireEvent.click(elements.reset);
    expect(push).not.toHaveBeenCalled();
  });

  it("hides search-empty for an unpublished catalog", async () => {
    const elements = await start("/projects/", 0);
    expect(elements.count.textContent).toBe("0");
    expect(elements.empty.hidden).toBe(true);
    expect(elements.pagination.hidden).toBe(true);
  });

  it.each([
    [1, ["1", "2", "3", "4", "5", "…", "20"]],
    [6, ["1", "…", "5", "6", "7", "…", "20"]],
    [20, ["1", "…", "16", "17", "18", "19", "20"]],
  ])("renders pagination for page %s", async (page, labels) => {
    const path = page === 1 ? "/projects/" : `/projects/page/${page}/`;
    await start(path, 40);
    const pages = document.querySelector("[data-catalog-pages]")!;
    expect([...pages.children].map((item) => item.textContent)).toEqual(labels);
    expect(pages.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
    expect(pages.querySelector('[aria-current="page"]')).toHaveTextContent(
      String(page),
    );
    expect(pages.querySelector('[data-catalog-page="1"]')).toHaveAttribute(
      "aria-label",
      "Первая страница",
    );
    expect(pages.querySelector('[data-catalog-page="20"]')).toHaveAttribute(
      "aria-label",
      "Последняя страница",
    );
    expect(
      document.querySelector("[data-catalog-page-count]"),
    ).toHaveTextContent(`${page} из 20`);
    pages.querySelectorAll("span").forEach((ellipsis) => {
      expect(ellipsis).toHaveAttribute("aria-hidden", "true");
    });
    for (const [direction, enabled] of [
      [link("Назад"), page > 1],
      [link("Вперёд"), page < 20],
    ] as const) {
      if (enabled) {
        expect(direction).toHaveAttribute("href");
        expect(direction).not.toHaveAttribute("aria-disabled");
      } else {
        expect(direction).not.toHaveAttribute("href");
        expect(direction).toHaveAttribute("aria-disabled", "true");
        expect(direction.tabIndex).toBe(-1);
        fireEvent.click(direction);
        expect(window.location.pathname).toBe(path);
      }
    }
  });

  it("updates the number window, directions and compact count on filtering", async () => {
    const elements = await start("/projects/page/3/", 6);
    const pages = document.querySelector("[data-catalog-pages]")!;
    const count = document.querySelector("[data-catalog-page-count]")!;
    expect(count).toHaveTextContent("3 из 3");
    expect(link("Вперёд")).not.toHaveAttribute("href");
    elements.input.value = "Alpha";
    fireEvent.submit(elements.form);
    expect(count).toHaveTextContent("1 из 2");
    expect(pages.children).toHaveLength(2);
    expect(link("Назад")).not.toHaveAttribute("href");
    expect(link("Вперёд")).toHaveAttribute("href", "/projects/page/2/?q=Alpha");
    elements.input.value = "Alpha bright";
    fireEvent.submit(elements.form);
    expect(elements.pagination.hidden).toBe(true);
    expect(pages.children).toHaveLength(0);
  });

  it("pages a small catalog and focuses its results", async () => {
    const elements = await start("/projects/?keep=1#results", 6);
    fireEvent.click(link("Вперёд").querySelector("span")!);
    expect(visible(elements.cards)).toEqual([2, 3]);
    expect(window.location.pathname).toBe("/projects/page/2/");
    expect(window.location.search).toBe("?keep=1");
    expect(window.location.hash).toBe("#results");
    expect(document.activeElement).toBe(elements.results);
    fireEvent.click(link("Последняя страница"));
    expect(visible(elements.cards)).toEqual([4, 5]);
  });

  it.each([
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { altKey: true },
    { button: 1 },
  ])("preserves native modified paging: %j", async (options) => {
    await start();
    const push = vi.spyOn(window.history, "pushState");
    const event = new dom.window.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      ...options,
    });
    link("Вперёд").dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(push).not.toHaveBeenCalled();
  });

  it("honors an already prevented pagination click", async () => {
    await start();
    const event = new dom.window.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
    });
    event.preventDefault();
    link("Вперёд").dispatchEvent(event);
    expect(window.location.pathname).toBe("/projects/");
  });

  it("cancels pending input when paging", async () => {
    const elements = await start();
    elements.input.value = "Alpha";
    fireEvent.input(elements.input);
    fireEvent.click(link("Вперёд"));
    expect(visible(elements.cards)).toEqual([5, 6]);
    await vi.advanceTimersByTimeAsync(300);
    expect(visible(elements.cards)).toEqual([5, 6]);
    expect(window.location.pathname).toBe("/projects/page/2/");
  });

  it("restores history and cancels pending searches", async () => {
    const elements = await start("/projects/?keep=1#results");
    fireEvent.click(link("Вперёд"));
    elements.input.value = "Alpha";
    fireEvent.submit(elements.form);
    elements.input.value = "missing";
    fireEvent.input(elements.input);
    window.history.back();
    await vi.runAllTimersAsync();
    expect(elements.input.value).toBe("");
    expect(visible(elements.cards)).toEqual([2, 3]);
    expect(window.location.pathname).toBe("/projects/page/2/");
    expect(window.location.search).toBe("?keep=1");
    window.history.forward();
    await vi.runAllTimersAsync();
    expect(elements.input.value).toBe("Alpha");
    expect(visible(elements.cards)).toEqual([1, 2]);
    expect(window.location.pathname).toBe("/projects/");
    expect(window.location.search).toBe("?keep=1&q=Alpha");
    expect(window.location.hash).toBe("#results");
  });
});
