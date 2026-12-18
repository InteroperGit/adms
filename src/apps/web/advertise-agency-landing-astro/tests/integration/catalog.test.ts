// Static HTML composition; browser scripts remain covered by E2E.
// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import Catalog from "@/components/features/catalog/Catalog.astro";
import ProjectCard from "@/components/features/projects/ProjectCard.astro";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import type { Project } from "@/types/catalog/projects";
import ProjectsIndex from "@/pages/projects/index.astro";
// prettier-ignore
import {
  getStaticPaths as getProjectStaticPaths,
} from "@/pages/projects/[id].astro";
import ProjectPage, {
  getStaticPaths as getProjectPageStaticPaths,
} from "@/pages/projects/page/[page].astro";
import {
  projectCatalogSettings,
  projectCatalogPage,
} from "@/content/sections/projects";
import { projectCategories } from "@/content/features/catalog/projectCategories";
// prettier-ignore
import {
  getVisibleProjects,
} from "@/validation/policies/projectPublication";
import { site } from "@/content/site";
import { render, renderDocument } from "@tests/helpers/render";
import { buildProject, cloneFixture } from "@tests/helpers/fixtures";
import publishedBlocksFixture from "@site-data/publication/publishedBlocks.json";
import validBlocksFixture from "@site-data/articles/blocks/validBlocks.json";
import {
  expectPage,
  expectMetadata,
  expectCanonical,
} from "@tests/helpers/pageContract";

const overrides = vi.hoisted(() => ({
  projects: undefined as Project[] | undefined,
}));

vi.mock("@/content/features/catalog/projects", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("@/content/features/catalog/projects")
    >();
  const { getAvailableProjectCategories } =
    await import("@/validation/policies/projectPublication");
  return {
    ...actual,
    get projects() {
      return overrides.projects ?? actual.projects;
    },
    get availableProjectCategories() {
      return getAvailableProjectCategories(
        overrides.projects ?? actual.projects,
        projectCategories,
      );
    },
  };
});

beforeEach(() => {
  overrides.projects = undefined;
});

it("composes a caller card with controls, results and pagination", async () => {
  const project: Project = {
    id: "synthetic-project-1",
    category: "sample",
    status: "published",
    title: "Fixture project",
    client: "Fixture client",
    description: "Fixture description",
    article: {
      title: "Fixture project",
      description: "Fixture description",
      status: "published",
      content: [],
    },
  };
  const body = await render(Catalog, {
    Item: ProjectCard,
    basePath: "/projects/",
    categories: [{ value: "sample", label: "Sample" }],
    currentPage: 1,
    id: "project-catalog",
    items: [
      {
        category: "sample",
        searchText: "Fixture project Fixture client Fixture description",
        props: { project },
      },
    ],
    labels: {
      allCategories: "All projects",
      category: "Category",
      count: "Projects found",
      emptyMessage: "No projects.",
      emptyTitle: "No projects yet",
      pagination: "Project pages",
      paginationFirst: "Первая страница",
      paginationLast: "Последняя страница",
      paginationPage: "Страница {page}",
      reset: "Reset filters",
      results: "Catalog results",
      search: "Search projects",
      searchEmptyMessage: "Change the search.",
      searchEmptyTitle: "No matches",
      searchPlaceholder: "Project or client",
    },
    pageCount: 2,
    pageHref: (page: number) => `/projects/page/${page}/`,
    pageSize: 1,
    resultsId: "catalog-results",
  });

  expect(body.querySelector("[data-catalog-controls]")).toBeInTheDocument();
  expect(body.querySelector("[data-catalog-count]")).toHaveTextContent("1");
  expect(body.querySelector("#catalog-results h3")).toHaveTextContent(
    "Fixture project",
  );
  expect(body.querySelector("[data-catalog-search-empty]")).toHaveAttribute(
    "hidden",
  );
  expect(body.querySelector("[data-catalog-pagination]")).toBeInTheDocument();
});

function catalogProjects(count = 3): Project[] {
  return Array.from({ length: count }, (_, index) =>
    buildProject({
      id: `synthetic-project-${index + 1}`,
      title: `Route project ${index + 1}`,
      status: index === 1 ? "draft" : "published",
      article: {
        content: cloneFixture(publishedBlocksFixture) as ContentBlock[],
      },
    }),
  );
}

const catalogRoutes = [
  { component: ProjectsIndex, path: "/projects/", page: 1 },
  { component: ProjectPage, path: "/projects/page/2/", page: 2 },
  { component: ProjectPage, path: "/projects/page/3/", page: 3 },
];

it.each(catalogRoutes)(
  "renders catalog $path with native page links",
  async ({ component, path, page }) => {
    overrides.projects = catalogProjects();
    const document = await renderDocument(component, {
      url:
        `https://request.test${path}?q=sign&category=sample` +
        `${page > 1 ? "&page=99" : ""}#results`,
      params: page > 1 ? { page: String(page) } : {},
      site: "https://production.test/",
    });
    expectPage(document);
    expectMetadata(
      document,
      `${site.logoText} | ${projectCatalogPage.title}` +
        (page > 1 ? ` — страница ${page}` : ""),
      projectCatalogPage.description,
    );
    expectCanonical(document, path);
    const heading = document.querySelector("main h1")!;
    expect(heading).toHaveClass("text-page-title");
    expect(heading).toHaveTextContent(projectCatalogPage.title);
    const subtitle = document.querySelector("main .catalog-subtitle")!;
    expect(subtitle).toHaveClass("text-subtitle-large");
    expect(subtitle).toHaveTextContent(projectCatalogPage.subtitle);
    expect(
      heading.compareDocumentPosition(subtitle) &
        document.defaultView!.Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(document.defaultView!.Node.DOCUMENT_POSITION_FOLLOWING);
    const breadcrumbs = document.querySelector(
      'nav[aria-label="Хлебные крошки"]',
    )!;
    expect(breadcrumbs.querySelector('a[href="/"]')).toHaveTextContent(
      site.breadcrumbs.home.label,
    );
    const breadcrumbCurrent = breadcrumbs.querySelector(
      '[aria-current="page"]',
    );
    expect(breadcrumbCurrent).toHaveTextContent(projectCatalogPage.title);
    expect(breadcrumbCurrent?.querySelector("a")).toBeNull();
    expect(
      breadcrumbs.compareDocumentPosition(document.querySelector("main h1")!) &
        document.defaultView!.Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(document.defaultView!.Node.DOCUMENT_POSITION_FOLLOWING);
    // A numbered path wins over a conflicting legacy page query.
    const current = page;
    const cards = [...document.querySelectorAll("[data-catalog-item]")];
    expect(cards).toHaveLength(3);
    expect(cards.filter((card) => !card.hasAttribute("hidden"))).toHaveLength(
      1,
    );
    expect(
      document.querySelector("[data-catalog-item]:not([hidden]) h3"),
    ).toHaveTextContent(`Route project ${current}`);
    expect(
      [...document.querySelectorAll("[data-project-link]")].map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual([
      "/projects/synthetic-project-1/",
      "/projects/synthetic-project-2/",
      "/projects/synthetic-project-3/",
    ]);
    expect(
      document.querySelector("[data-catalog-controls]"),
    ).toBeInTheDocument();
    expect(
      document.querySelector('label[for="project-catalog-search"]'),
    ).toHaveTextContent(projectCatalogPage.labels.search);
    expect(document.querySelector("#project-catalog-search")).toHaveAttribute(
      "placeholder",
      projectCatalogPage.labels.searchPlaceholder,
    );
    expect(document.querySelector("[data-catalog-count]")).toHaveTextContent(
      "3",
    );
    expect(
      document.querySelector('[data-catalog-pagination] [aria-current="page"]'),
    ).toHaveTextContent(String(current));
    const pagination = document.querySelector("[data-catalog-pagination]")!;
    expect(pagination).not.toHaveAttribute("hidden");
    expect(
      pagination.querySelector('a[aria-label="Первая страница"]'),
    ).toHaveAttribute("href", "/projects/");
    expect(
      pagination.querySelector('a[aria-label="Последняя страница"]'),
    ).toHaveAttribute("href", "/projects/page/3/");
    if (current === 1) {
      expect(pagination.querySelector('a[aria-label="Назад"]')).toHaveAttribute(
        "aria-disabled",
        "true",
      );
    }
    if (current === 2) {
      expect(pagination.querySelector('a[aria-label="Назад"]')).toHaveAttribute(
        "href",
        "/projects/",
      );
    }
    if (current < 3) {
      expect(
        pagination.querySelector('a[aria-label="Вперёд"]'),
      ).toHaveAttribute("href", "/projects/page/" + `${current + 1}/`);
    }
    if (current === 3) {
      expect(
        pagination.querySelector('a[aria-label="Вперёд"]'),
      ).toHaveAttribute("aria-disabled", "true");
      expect(pagination.querySelector('a[aria-label="Назад"]')).toHaveAttribute(
        "href",
        "/projects/page/2/",
      );
    }
  },
);

it.each(catalogRoutes)(
  "keeps empty catalog $path readable",
  async ({ component, path }) => {
    overrides.projects = [];
    const document = await renderDocument(component, {
      url: `https://request.test${path}`,
      params: { page: "2" },
    });
    expectPage(document);
    expect(document.querySelector("[data-catalog-item]")).toBeNull();
    expect(document.querySelector(".catalog-empty")).toBeInTheDocument();
    expect(document.querySelector(".catalog-empty h2")).toHaveTextContent(
      projectCatalogPage.labels.emptyTitle,
    );
    expect(document.querySelector(".catalog-empty p")).toHaveTextContent(
      projectCatalogPage.labels.emptyMessage,
    );
    expect(document.querySelector("[data-catalog-count]")).toHaveTextContent(
      "0",
    );
    expect(document.querySelector("[data-catalog-pagination]")).toHaveAttribute(
      "hidden",
    );
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  },
);

it("aligns public project routes, cards, count and categories", async () => {
  const records = [
    buildProject({
      id: "synthetic-project-10",
      status: "published",
      category: "sample",
      article: {
        content: cloneFixture(publishedBlocksFixture) as ContentBlock[],
      },
    }),
    buildProject({
      id: "synthetic-project-11",
      status: "draft",
      category: "other",
      article: { content: [] },
    }),
    buildProject({
      id: "synthetic-project-12",
      status: "published",
      category: undefined,
      article: { content: cloneFixture(validBlocksFixture) as ContentBlock[] },
    }),
    buildProject({
      id: "synthetic-project-13",
      status: "draft",
      category: "other",
    }),
  ];
  const publicProjects = getVisibleProjects(records);
  overrides.projects = publicProjects;

  const projectPaths = getProjectStaticPaths();
  expect(projectPaths.map(({ params }) => params.id)).toEqual(
    publicProjects.map(({ id }) => String(id)),
  );
  expect(projectPaths.map(({ props }) => props.project.status)).toEqual([
    "published",
    "published",
  ]);

  const pagePaths = getProjectPageStaticPaths();
  const pageCount = Math.ceil(
    publicProjects.length / projectCatalogSettings.pageSize,
  );
  expect(pagePaths.map(({ params }) => params.page)).toEqual(
    Array.from({ length: pageCount - 1 }, (_, index) => String(index + 2)),
  );

  const document = await renderDocument(ProjectsIndex, {
    url: "https://request.test/projects/",
    site: "https://production.test/",
  });
  const expectedPaths = publicProjects.map(({ id }) => `/projects/${id}/`);
  expect(document.querySelectorAll("[data-catalog-item]")).toHaveLength(
    publicProjects.length,
  );
  expect(document.querySelector("[data-catalog-count]")).toHaveTextContent(
    String(publicProjects.length),
  );
  expect(
    [...document.querySelectorAll("[data-project-link]")].map((link) =>
      link.getAttribute("href"),
    ),
  ).toEqual(expectedPaths);
  expect(
    [...document.querySelectorAll("#project-catalog-category option")].map(
      (option) => option.getAttribute("value"),
    ),
  ).toEqual(["", "sample"]);
});

it.each([
  { query: "0", current: 1 },
  { query: "-1", current: 1 },
  { query: "invalid", current: 1 },
  { query: "1.5", current: 1 },
  { query: "99", current: 1 },
])(
  "ignores catalog query page=$query and renders page $current",
  async ({ query, current }) => {
    overrides.projects = catalogProjects();
    const document = await renderDocument(ProjectsIndex, {
      url: `https://request.test/projects/?page=${query}`,
    });
    expect(
      document.querySelector("[data-catalog-item]:not([hidden]) h3"),
    ).toHaveTextContent(`Route project ${current}`);
    const edge = current === 1 ? "Назад" : "Вперёд";
    expect(document.querySelector(`[aria-label="${edge}"]`)).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  },
);
