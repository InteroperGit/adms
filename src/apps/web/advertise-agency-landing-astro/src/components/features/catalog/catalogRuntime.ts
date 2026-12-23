// Enhance the static catalogue with filtering, URL state and pagination.

import { getPaginationItems } from "@/components/ui/pagination/pagination";

const CYRILLIC_YO_PATTERN = /\u0451/g;
const WHITESPACE_PATTERN = /\s+/g;
const PAGE_SUFFIX_PATTERN = /^(\d+)\/?$/;
const INTEGER_PATTERN = /^\d+$/;

const SEARCH_DELAY = 250;
const CATALOG_RETURN_FOCUS_KEY = "project-catalog-return-focus";
/** Normalize Russian text while preserving useful word boundaries. */
export function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase("ru-RU")
    .replace(CYRILLIC_YO_PATTERN, "е")
    .replace(WHITESPACE_PATTERN, " ")
    .trim();
}

/** Return true when every entered word appears in the searchable text. */
export function matchesSearch(text: string, query: string): boolean {
  const normalizedText = normalizeSearch(text);
  const words = normalizeSearch(query).split(" ").filter(Boolean);
  return words.every((word) => normalizedText.includes(word));
}

interface CatalogElements {
  root: HTMLElement;
  form: HTMLFormElement;
  input: HTMLInputElement;
  category: HTMLSelectElement;
  cards: HTMLElement[];
  records: CatalogRecord[];
  count: HTMLElement;
  countValue: HTMLElement;
  empty: HTMLElement;
  reset: HTMLButtonElement;
  pagination: HTMLElement;
  pages: HTMLElement;
  pageCount: HTMLElement;
  previous: HTMLAnchorElement;
  next: HTMLAnchorElement;
  pageSize: number;
  basePath: string;
  /** Cancel superseded input when a visitor commits another navigation. */
  searchTimer?: number;
}

export interface CatalogRecord {
  category: string;
  searchText: string;
}

/** Select matching records without depending on a browser or the DOM. */
export function filterCatalog(
  records: CatalogRecord[],
  query: string,
  selectedCategory: string,
): CatalogRecord[] {
  return records.filter((record) => {
    const matchesCategory =
      !selectedCategory || record.category === selectedCategory;
    return matchesCategory && matchesSearch(record.searchText, query);
  });
}

function getElements(): CatalogElements | undefined {
  const root = document.querySelector<HTMLElement>("[data-catalog]");
  if (!root) {
    return undefined;
  }
  const form = root.querySelector<HTMLFormElement>("[data-catalog-controls]");
  const input = root.querySelector<HTMLInputElement>('input[name="q"]');
  const category = root.querySelector<HTMLSelectElement>(
    'select[name="category"]',
  );
  const count = root.querySelector<HTMLElement>("[data-catalog-count]");
  const countValue = root.querySelector<HTMLElement>(
    "[data-catalog-count-value]",
  );
  const empty = root.querySelector<HTMLElement>("[data-catalog-search-empty]");
  const reset = root.querySelector<HTMLButtonElement>("[data-catalog-reset]");
  const pagination = root.querySelector<HTMLElement>(
    "[data-catalog-pagination]",
  );
  const pages = root.querySelector<HTMLElement>("[data-catalog-pages]");
  const pageCount = root.querySelector<HTMLElement>(
    "[data-catalog-page-count]",
  );
  const previous = root.querySelector<HTMLAnchorElement>(
    "[data-catalog-previous]",
  );
  const next = root.querySelector<HTMLAnchorElement>("[data-catalog-next]");
  const rawPageSize = root.dataset.catalogPageSize;
  const basePath = root.dataset.catalogBasePath;
  const pageSize = Number(rawPageSize);
  const cards = Array.from(
    root.querySelectorAll<HTMLElement>("[data-catalog-item]"),
  );
  if (
    !basePath ||
    !form ||
    !input ||
    !category ||
    !count ||
    !countValue ||
    !empty ||
    !reset ||
    !pagination ||
    !pages ||
    !pageCount ||
    !previous ||
    !next ||
    !Number.isInteger(pageSize) ||
    pageSize < 1
  ) {
    return undefined;
  }
  return {
    root,
    form,
    input,
    category,
    cards,
    records: cards.map((card) => ({
      category: card.dataset.category ?? "",
      searchText: card.dataset.search ?? "",
    })),
    count,
    countValue,
    empty,
    reset,
    pagination,
    pages,
    pageCount,
    previous,
    next,
    pageSize,
    basePath,
  };
}

function readState(basePath: string): {
  query: string;
  category: string;
  page: number;
} {
  const params = new URLSearchParams(window.location.search);
  const pagePrefix = `${basePath}page/`;
  const routeSuffix = window.location.pathname.startsWith(pagePrefix)
    ? window.location.pathname.slice(pagePrefix.length)
    : "";
  const routePage = routeSuffix.match(PAGE_SUFFIX_PATTERN)?.[1];
  const rawPage = routePage ?? "";
  const parsedPage = INTEGER_PATTERN.test(rawPage) ? Number(rawPage) : 1;
  return {
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
    page: Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1,
  };
}

function writeState(
  elements: CatalogElements,
  page: number,
  mode: "push" | "replace",
): void {
  const url = pageUrl(elements, page);
  const hash = window.location.hash;
  const current = `${window.location.pathname}${window.location.search}${hash}`;
  if (url === current) {
    return;
  }
  if (mode === "push") {
    window.history.pushState(null, "", url);
  } else {
    window.history.replaceState(null, "", url);
  }
}

function renderPagination(
  elements: CatalogElements,
  current: number,
  total: number,
): void {
  elements.pagination.hidden = total <= 1;
  elements.pageCount.textContent = `${current} из ${total}`;
  const directions = [
    { link: elements.previous, page: current - 1, enabled: current > 1 },
    { link: elements.next, page: current + 1, enabled: current < total },
  ];
  for (const { link, page, enabled } of directions) {
    if (enabled) {
      link.href = pageUrl(elements, page);
      link.dataset.catalogPage = String(page);
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
    } else {
      link.removeAttribute("href");
      delete link.dataset.catalogPage;
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
    }
  }

  elements.pages.replaceChildren(
    ...getPaginationItems(total, current).map((page) => {
      if (page === "ellipsis") {
        const ellipsis = document.createElement("span");
        ellipsis.className = "catalog-pagination__ellipsis";
        ellipsis.textContent = "…";
        ellipsis.setAttribute("aria-hidden", "true");
        return ellipsis;
      }
      const link = document.createElement("a");
      link.className = "catalog-pagination__link";
      link.dataset.catalogPage = String(page);
      link.textContent = String(page);
      const label =
        page === 1
          ? elements.pagination.dataset.paginationFirst
          : page === total
            ? elements.pagination.dataset.paginationLast
            : elements.pagination.dataset.paginationPage?.replace(
                "{page}",
                String(page),
              );
      if (label) {
        link.setAttribute("aria-label", label);
      }
      link.href = pageUrl(elements, page);
      if (page === current) {
        link.setAttribute("aria-current", "page");
      }
      return link;
    }),
  );
}

function pageUrl(elements: CatalogElements, page: number): string {
  const params = new URLSearchParams(window.location.search);
  params.delete("q");
  params.delete("category");
  params.delete("page");
  const query = elements.input.value.trim();
  if (query) {
    params.set("q", query);
  }
  if (elements.category.value) {
    params.set("category", elements.category.value);
  }
  const path =
    page > 1 ? `${elements.basePath}page/${page}/` : elements.basePath;
  const suffix = params.toString();
  return `${path}${suffix ? `?${suffix}` : ""}` + window.location.hash;
}

/** Apply filters and show only the requested page of matching cards. */
function applyFilters(
  elements: CatalogElements,
  requestedPage: number,
): number {
  const matching = filterCatalog(
    elements.records,
    elements.input.value,
    elements.category.value,
  );
  const total = Math.max(1, Math.ceil(matching.length / elements.pageSize));
  const page = Math.min(Math.max(requestedPage, 1), total);
  const start = (page - 1) * elements.pageSize;
  const positions = new Map(matching.map((record, index) => [record, index]));
  elements.cards.forEach((card, index) => {
    const matchIndex = positions.get(elements.records[index]) ?? -1;
    card.hidden = matchIndex < start || matchIndex >= start + elements.pageSize;
  });
  elements.countValue.textContent = String(matching.length);
  elements.empty.hidden = matching.length !== 0 || elements.cards.length === 0;
  renderPagination(elements, page, total);
  return page;
}

function update(
  elements: CatalogElements,
  page: number,
  push: boolean,
  moveFocus = false,
): void {
  // Explicit actions supersede pending input so it cannot reset their page.
  window.clearTimeout(elements.searchTimer);
  elements.searchTimer = undefined;
  const actualPage = applyFilters(elements, page);
  writeState(elements, actualPage, push ? "push" : "replace");
  if (moveFocus) {
    elements.root.querySelector<HTMLElement>("[data-catalog-results]")?.focus();
  }
}

/** Install progressive enhancement without changing the no-JS HTML. */
function initializeCatalog(): void {
  const elements = getElements();
  if (!elements) {
    return;
  }
  elements.form.hidden = false;
  const state = readState(elements.basePath);
  elements.input.value = state.query;
  elements.category.value = state.category;
  if (elements.category.selectedIndex < 0) {
    elements.category.value = "";
  }
  const resetPage = (push: boolean) => update(elements, 1, push);
  elements.input.addEventListener("input", () => {
    window.clearTimeout(elements.searchTimer);
    elements.searchTimer = window.setTimeout(
      () => resetPage(false),
      SEARCH_DELAY,
    );
  });
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    resetPage(true);
  });
  elements.category.addEventListener("change", () => resetPage(true));
  elements.reset.addEventListener("click", () => {
    elements.input.value = "";
    elements.category.value = "";
    resetPage(true);
    elements.input.focus();
  });
  elements.pagination.addEventListener("click", (event) => {
    // Modified clicks keep native new-tab/window behavior and link URLs.
    const shouldUseNativeNavigation =
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element);
    if (shouldUseNativeNavigation) {
      return;
    }
    const link = event.target.closest<HTMLAnchorElement>(
      "a[href][data-catalog-page]",
    );
    if (link) {
      event.preventDefault();
      update(elements, Number(link.dataset.catalogPage), true, true);
    }
  });
  window.addEventListener("popstate", () => {
    // Restored history wins over input scheduled on the page being left.
    window.clearTimeout(elements.searchTimer);
    elements.searchTimer = undefined;
    const next = readState(elements.basePath);
    elements.input.value = next.query;
    elements.category.value = next.category;
    if (elements.category.selectedIndex < 0) {
      elements.category.value = "";
    }
    applyFilters(elements, next.page);
  });
  const actualPage = applyFilters(elements, state.page);
  delete elements.root.closest<HTMLElement>("[data-catalog-pending]")?.dataset
    .catalogPending;
  restoreCatalogReturnFocus(elements);
  if (state.category !== elements.category.value || actualPage !== state.page) {
    writeState(elements, actualPage, "replace");
  }
}

function restoreCatalogReturnFocus(elements: CatalogElements): void {
  if (window.location.hash !== "#catalog-results") {
    return;
  }
  try {
    const mode = sessionStorage.getItem(CATALOG_RETURN_FOCUS_KEY);
    sessionStorage.removeItem(CATALOG_RETURN_FOCUS_KEY);
    const results = elements.root.querySelector<HTMLElement>(
      "[data-catalog-results]",
    );
    if (mode === "keyboard" && results) {
      // Fragment focus differs across browsers; keep the native anchor scroll.
      results.focus({ preventScroll: true });
    }
    if (mode === "pointer" && results) {
      // Fragment navigation focuses the target after the page script runs.
      window.setTimeout(() => {
        if (document.activeElement === results) {
          results.blur();
        }
      }, 0);
    }
  } catch {
    // The browser's native fragment focus remains the accessible fallback.
  }
}

if (typeof document !== "undefined") {
  initializeCatalog();
}
