// Static HTML composition; browser scripts remain covered by E2E.
// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
// prettier-ignore
import ContentBlocks from
  "@/components/features/articles/ContentBlocks.astro";
import fixture from "@site-data/articles/blocks/renderingBlocks.json";
import download from "@site-data/articles/mdx/download.json";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import type { Project } from "@/types/catalog/projects";
import type { ServicesContent } from "@/types/catalog/services";
import type { SiteMode } from "@/types/site/site";
import ProjectDetail, {
  getStaticPaths as getProjectStaticPaths,
} from "@/pages/projects/[id].astro";
import type { APIContext } from "astro";
// prettier-ignore
import {
  getVisibleProjects,
} from "@/validation/policies/projectPublication";
import ServicePage, {
  getStaticPaths as getServiceStaticPaths,
} from "@/pages/services/[id].astro";
import { services } from "@/content/features/catalog/services";
import { site } from "@/content/site";
import { siteSettings } from "@/content/settings/site";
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
  services: undefined as ServicesContent | undefined,
  projects: undefined as Project[] | undefined,
  mode: undefined as SiteMode | undefined,
}));

vi.mock("@/content/settings/siteMode", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/content/settings/siteMode")>();
  return {
    ...actual,
    get siteMode() {
      return overrides.mode ?? actual.siteMode;
    },
  };
});

vi.mock("@/content/features/catalog/projects", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("@/content/features/catalog/projects")
    >();
  return {
    ...actual,
    get projects() {
      return overrides.projects ?? actual.projects;
    },
  };
});

vi.mock("@/content/features/catalog/services", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("@/content/features/catalog/services")
    >();
  const { getVisibleServices } =
    await import("@/validation/policies/servicePublication");
  return {
    ...actual,
    get services() {
      return overrides.services ?? actual.services;
    },
    get visibleServices() {
      return getVisibleServices(
        overrides.services ?? actual.services,
        "production",
      );
    },
  };
});

beforeEach(() => {
  overrides.services = undefined;
  overrides.projects = undefined;
  overrides.mode = undefined;
});

it("composes service content and fallback actions", async () => {
  const service = services.items.find((item) => item.id === "neon")!;
  const body = await renderDocument(ServicePage, { props: { service } });

  expect(body.querySelector("article.service-article")).toBeInTheDocument();
  expect(body.querySelector("h1")).toBeInTheDocument();
  expect(body.querySelector(".content-blocks")).toBeInTheDocument();
  expect(body.querySelector('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, follow",
  );
  expect(body.querySelector('a[href="/#order-inquiry"]')).toBeInTheDocument();
});

it("composes content blocks with ownership and safe fallback", async () => {
  const body = await render(ContentBlocks, {
    blocks: fixture as ContentBlock[],
    context: {
      id: "synthetic-project-1",
      category: "sample",
      published: true,
    },
  });

  expect(body.querySelector(".content-blocks")).toBeInTheDocument();
  expect(body.querySelector("h2")).toBeInTheDocument();
  expect(body.querySelector('nav[aria-label="Contents"]')).toBeInTheDocument();
  expect(body.querySelector('nav a[href="#intro"]')).toHaveTextContent(
    "Fixture heading",
  );
  expect(body.querySelector(".inquiry-link")).toBeInTheDocument();
  expect(body.querySelector('a[href^="javascript:"]')).toBeNull();
  expect(body.querySelectorAll("ol, ul").length).toBeGreaterThanOrEqual(2);
});

it("keeps empty article streams safe and renderable", async () => {
  const body = await render(ContentBlocks, { blocks: [] });

  expect(body.querySelector(".content-blocks")).toBeInTheDocument();
  expect(body.querySelector(".block-demo-notice")).toBeNull();
  expect(body.querySelector('a[href^="javascript:"]')).toBeNull();
  expect(body.querySelectorAll(".content-block")).toHaveLength(0);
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

it("renders approved project content and catalog navigation", async () => {
  const project = catalogProjects(1)[0];
  const document = await renderDocument(ProjectDetail, {
    props: { project },
    params: { id: "1" },
    url: "https://request.test/projects/synthetic-project-1/?tracking=1",
    site: "https://production.test/",
  });
  expectPage(document);
  expectMetadata(
    document,
    `${site.logoText} | Route project 1`,
    project.description,
  );
  expectCanonical(document, "/projects/synthetic-project-1/");
  expect(document.querySelector(".project-notice")).toBeNull();
  const article = document.querySelector("main article")!;
  expect(article.querySelector("h1")).toHaveClass("text-article-title");
  expect(article.querySelector(".article-draft")).toBeNull();
  expect(
    [...article.querySelectorAll("h1, h2, .content-blocks p")].map((node) =>
      node.textContent?.trim(),
    ),
  ).toEqual([
    "Route project 1",
    "Approved article topic",
    "Approved article copy",
  ]);
  expect(
    article.querySelector("[data-project-catalog-return]"),
  ).toHaveAttribute("href", "/projects/");
  expect(article.querySelector('a[href="/#contacts"]')).toBeNull();
});

it("uses the configured project breadcrumb destination", async () => {
  const original = siteSettings.breadcrumbs.projects.href;
  siteSettings.breadcrumbs.projects.href = "/custom-projects/";
  try {
    const document = await renderDocument(ProjectDetail, {
      props: { project: catalogProjects(1)[0] },
      params: { id: "1" },
    });
    expect(
      document.querySelector("[data-project-catalog-return]"),
    ).toHaveAttribute("href", "/custom-projects/");
  } finally {
    siteSettings.breadcrumbs.projects.href = original;
  }
});

it.each(["draft", "empty", "nested-draft"])(
  "renders project edge case %s with publication metadata",
  async (kind) => {
    const content =
      kind === "empty"
        ? []
        : ([
            {
              type: "paragraph",
              status: "published" as const,
              paragraphs: ["Visible demo article copy"],
            },
            {
              type: "paragraph",
              paragraphs: ["Withheld draft article copy"],
              status: "draft",
            },
          ] as ContentBlock[]);
    const project = buildProject({
      title: "Edge project",
      status: kind === "nested-draft" ? "published" : "draft",
      date: undefined,
      article: { content },
    });
    const document = await renderDocument(ProjectDetail, {
      props: { project },
      params: { id: String(project.id) },
      url: `https://request.test/projects/${project.id}/`,
    });
    expectPage(document);
    expectMetadata(
      document,
      `${site.logoText} | Edge project`,
      project.description,
      kind !== "nested-draft",
    );
    expect(document.querySelector(".project-notice")).toBeNull();
    expect(document.querySelector("main h1")).toHaveTextContent("Edge project");
    if (kind === "nested-draft") {
      expect(document.querySelector(".article-draft")).toBeNull();
    } else {
      expect(document.querySelector(".article-draft")).toHaveTextContent(
        siteSettings.articleDraftNotice,
      );
    }
    expect(
      [
        ...document.querySelectorAll(
          "main article h1, main .article-draft, " +
            "main .project-meta, main .content-blocks",
        ),
      ].map((element) =>
        element.classList.contains("content-blocks")
          ? "blocks"
          : element.tagName,
      ),
    ).toEqual(
      kind === "nested-draft"
        ? ["H1", "DL", "blocks"]
        : ["H1", "P", "DL", "blocks"],
    );
    expect(document.querySelector(".project-meta")).toHaveTextContent(
      "Уточняется",
    );
    expect(document.querySelector("main")).not.toHaveTextContent(
      "Withheld draft article copy",
    );
    if (kind === "empty") {
      expect(document.querySelectorAll(".content-block")).toHaveLength(0);
    } else {
      const blocks = document.querySelector(".content-blocks")!;
      expect(blocks).toHaveTextContent("Visible demo article copy");
      expect(blocks).not.toHaveTextContent("Withheld draft article copy");
    }
    expect(
      document.querySelector('main a[href="/projects/"]'),
    ).toBeInTheDocument();
  },
);

const serviceRoutes = [
  { component: ServicePage, id: "montazh" },
  { component: ServicePage, id: "neon" },
  { component: ServicePage, id: "obyomnye-konstruktsii" },
  { component: ServicePage, id: "svetovye-bukvy" },
  { component: ServicePage, id: "vyveski" },
];

it("generates service routes from catalog IDs and passes typed props", () => {
  const paths = getServiceStaticPaths();
  expect(paths.map(({ params }) => params.id)).toEqual(
    services.items
      .filter(
        (service) =>
          service.status === "published" &&
          service.article.status === "published" &&
          service.href,
      )
      .map((service) => service.id),
  );
  expect(paths.every(({ props }) => "service" in props)).toBe(true);
});

function approvedServices() {
  const content = cloneFixture(services);

  for (const service of content.items) {
    service.name = `Route service ${service.id}`;
    service.status = "published";

    service.article = {
      title: `Article ${service.id}`,
      description: `Summary ${service.id}`,
      status: "published",
      content: cloneFixture(publishedBlocksFixture) as ContentBlock[],
    };
  }
  return content;
}

it.each(serviceRoutes)(
  "renders approved service route $id",
  async ({ component, id }) => {
    overrides.services = approvedServices();
    const document = await renderDocument(component, {
      props: {
        service: overrides.services.items.find((item) => item.id === id),
      },
      url: `https://request.test/services/${id}/?tracking=1`,
      site: "https://production.test/",
    });
    expectPage(document);
    expectMetadata(
      document,
      `${site.logoText} | Article ${id}`,
      `Summary ${id}`,
    );
    expectCanonical(document, `/services/${id}/`);
    expect(document.querySelector("main h1")).toHaveTextContent(
      `Route service ${id}`,
    );
    expect(document.querySelector(".article-draft")).toBeNull();
    expect(
      [
        ...document.querySelectorAll(
          "main h1, main h2, main .content-blocks p",
        ),
      ].map((node) => node.textContent?.trim()),
    ).toEqual([
      `Route service ${id}`,
      "Approved article topic",
      "Approved article copy",
    ]);
    expect(
      document.querySelector('.breadcrumb-trail a[href="/services/"]'),
    ).toHaveTextContent(siteSettings.breadcrumbs.services.label);
  },
);

it.each(serviceRoutes)(
  "renders demo service route $id before its copy",
  async ({ component, id }) => {
    overrides.services = approvedServices();
    const service = overrides.services.items.find((item) => item.id === id)!;
    service.article.content = [
      {
        type: "paragraph",
        status: "published" as const,
        paragraphs: ["Visible demo article copy"],
      },
      {
        type: "paragraph",
        paragraphs: ["Withheld draft article copy"],
        status: "draft",
      },
    ];
    const document = await renderDocument(component, {
      props: {
        service: overrides.services.items.find((item) => item.id === id),
      },
      url: `https://request.test/services/${id}/`,
    });
    expectPage(document);
    expectMetadata(
      document,
      `${site.logoText} | Article ${id}`,
      `Summary ${id}`,
      false,
    );
    const blocks = document.querySelector(".content-blocks")!;
    expect(document.querySelector(".article-draft")).toBeNull();
    expect(blocks).toHaveTextContent("Visible demo article copy");
    expect(blocks).not.toHaveTextContent("Withheld draft article copy");
  },
);

it.each(serviceRoutes)(
  "keeps empty service route $id usable",
  async ({ component, id }) => {
    overrides.services = approvedServices();
    overrides.services.items[0].status = "draft";
    const service = overrides.services.items.find((item) => item.id === id)!;
    service.article.content = [];
    const document = await renderDocument(component, {
      props: { service },
    });
    expectPage(document);
    expectMetadata(
      document,
      `${site.logoText} | Article ${id}`,
      `Summary ${id}`,
      service.article.status === "draft",
    );
    expect(document.querySelectorAll(".content-block")).toHaveLength(0);
    expect(
      document.querySelector('.breadcrumb-trail a[href="/"]'),
    ).toHaveTextContent(siteSettings.breadcrumbs.home.label);
    expect(
      document.querySelector('.breadcrumb-trail a[href="/services/"]'),
    ).toHaveTextContent(siteSettings.breadcrumbs.services.label);
  },
);

it("keeps development preview routes out of the sitemap", async () => {
  overrides.mode = "development";
  const project = buildProject({
    id: "synthetic-project-83",
    status: "published",
    article: { status: "draft" },
  });
  overrides.projects = [project];
  overrides.services = approvedServices();
  const service = overrides.services.items[0];
  service.article.status = "draft";
  overrides.services.items = [
    service,
    { ...structuredClone(service), id: "without-route", href: undefined },
  ];

  expect(getProjectStaticPaths().map(({ params }) => params.id)).toEqual([
    project.id,
  ]);
  expect(getServiceStaticPaths().map(({ params }) => params.id)).toEqual([
    service.id,
  ]);

  vi.resetModules();
  const { GET } = await import("@/pages/sitemap.xml");
  const response = await GET({
    site: new URL("https://production.test/"),
  } as APIContext);
  const xml = await response.text();
  expect(xml).not.toContain(`/projects/${project.id}/`);
  expect(xml).not.toContain(service.href);
});

it.each([
  { state: "approved", projectIndex: true, serviceIndex: true },
  { state: "draft", projectIndex: false, serviceIndex: false },
  { state: "draft", projectIndex: false, serviceIndex: false },
  { state: "nested-draft", projectIndex: true, serviceIndex: true },
  { state: "empty", projectIndex: true, serviceIndex: true },
])(
  "aligns $state static routes, metadata and sitemap publication",
  async ({ state, projectIndex, serviceIndex }) => {
    let blocks = cloneFixture(publishedBlocksFixture) as ContentBlock[];
    if (state === "empty") {
      blocks = [];
    } else if (state === "nested-draft") {
      blocks.push({
        type: "image-gallery",
        status: "draft" as const,
        images: [
          {
            src: "/media/visible-demo.jpg",
            alt: "Visible nested demonstration",
            width: 400,
            height: 300,
          },
          {
            src: "/media/withheld.jpg",
            alt: "Withheld nested draft",
            width: 400,
            height: 300,
          },
        ],
      });
    } else if (state === "draft") {
      blocks = cloneFixture(validBlocksFixture) as ContentBlock[];
    }
    const project = buildProject({
      id: "synthetic-project-81",
      status: state === "draft" || state === "draft" ? "draft" : "published",
      article: { content: blocks },
    });
    // Match the real loader boundary: drafts never reach route generation.
    overrides.projects = getVisibleProjects([project], "development");
    overrides.services = approvedServices();
    const service = overrides.services.items[0];
    service.article.content = cloneFixture(blocks);
    service.article.status = state === "draft" ? "draft" : "published";
    overrides.services.items = [
      service,
      {
        ...cloneFixture(service),
        id: "without-route",
        href: undefined,
      },
    ];
    const projectPaths = getProjectStaticPaths();
    expect(projectPaths).toEqual(
      state === "draft" || state === "draft"
        ? []
        : [
            {
              params: { id: "synthetic-project-81" },
              props: { project },
            },
          ],
    );
    const servicePaths = getServiceStaticPaths();
    expect(servicePaths).toEqual(
      state === "draft"
        ? []
        : [
            {
              params: { id: service.id },
              props: { service },
            },
          ],
    );
    const expectedPaths = [];
    if (state !== "draft" && state !== "draft") {
      const document = await renderDocument(ProjectDetail, {
        props: projectPaths[0].props,
        url: "https://request.test/projects/synthetic-project-81/?tracking=1",
        site: "https://production.test/",
      });
      expectCanonical(document, "/projects/synthetic-project-81/");
      expectMetadata(
        document,
        `${site.logoText} | ${project.title}`,
        project.description,
        !projectIndex,
      );
      expect(document.querySelector("main")).not.toHaveTextContent(
        "Withheld draft article copy",
      );
      expect(
        document.querySelector('img[alt="Withheld nested draft"]'),
      ).toBeNull();
      if (state === "nested-draft") {
        expect(
          document.querySelector('img[alt="Visible nested demonstration"]'),
        ).toBeNull();
      }
      if (projectIndex) {
        expectedPaths.push("/projects/synthetic-project-81/");
      }
    }
    if (state !== "draft") {
      const document = await renderDocument(ServicePage, {
        props: servicePaths[0].props,
        url: `https://request.test/services/${service.id}/?tracking=1`,
        site: "https://production.test/",
      });
      expectCanonical(document, `/services/${service.id}/`);
      expectMetadata(
        document,
        `${site.logoText} | ${service.article.title}`,
        service.article.description,
        !serviceIndex,
      );
      expect(document.querySelector(".article-draft")).toBeNull();
      expect(
        document.querySelector('img[alt="Withheld nested draft"]'),
      ).toBeNull();
      expect(document.querySelector("main")).not.toHaveTextContent(
        "Withheld draft article copy",
      );
      if (state === "nested-draft") {
        expect(
          document.querySelector('img[alt="Visible nested demonstration"]'),
        ).toBeNull();
      }
      if (serviceIndex) {
        expectedPaths.push(service.href!);
      }
    }
    // The endpoint captures paths at build-time module evaluation.
    vi.resetModules();
    const { GET } = await import("@/pages/sitemap.xml");
    const response = await GET({
      site: new URL("https://production.test/"),
    } as APIContext);
    const xml = await response.text();
    const articleLocations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((match) => new URL(match[1]).pathname)
      .filter(
        (path) =>
          path.startsWith("/services/") ||
          /^\/projects\/synthetic-project-\d+\/$/.test(path),
      );
    expect(articleLocations).toEqual(expectedPaths);
  },
);

it.each(["project", "service"] as const)(
  "propagates %s ownership through rich article composition",
  async (kind) => {
    const category = kind === "project" ? "led-letters" : "svetovye-bukvy";
    const blocks = cloneFixture(fixture) as ContentBlock[];
    blocks.push({
      type: "order-form",
      status: "published" as const,
      id: "owner-form",
      formId: "led-letters",
      context: kind,
      category,
    });
    let document: Document;
    if (kind === "project") {
      document = await renderDocument(ProjectDetail, {
        props: {
          project: buildProject({
            id: "synthetic-project-82",
            status: "published",
            category: "led-letters",
            article: { content: blocks },
          }),
        },
      });
    } else {
      overrides.services = approvedServices();
      const service = overrides.services.items.find(
        (item) => item.id === category,
      )!;
      service.article.content = blocks;
      document = await renderDocument(ServicePage, { props: { service } });
    }
    const article = document.querySelector("main article")!;
    expect(
      article.querySelector('a[href="https://example.test/guide"]'),
    ).toBeInTheDocument();
    expect(article.querySelector('a[href^="javascript:"]')).toBeNull();
    expect(article.querySelector(".content-image img")).toHaveAttribute(
      "src",
      "/media/fixture.jpg",
    );
    expect(
      article.querySelector('.responsive-image-error[role="status"]'),
    ).toBeInTheDocument();
    expect(article.querySelector(".video-native-fallback a")).toHaveAttribute(
      "href",
      "/media/fixture.mp4",
    );
    expect(article.querySelector(".video-transcript")).toHaveTextContent(
      "Fixture transcript",
    );
    const form = article.querySelector("#owner-form")!;
    expect(form.querySelector(`[name="${kind}Id"]`)).toHaveValue(
      kind === "project" ? "synthetic-project-82" : category,
    );
    expect(form.querySelector("[data-led-letters]")).toBeInTheDocument();
    expect(form).toHaveClass("inquiry-layout");
  },
);

it("renders the JSON download through the article block stream", async () => {
  const body = await render(ContentBlocks, {
    blocks: [download] as ContentBlock[],
  });
  const link = body.querySelector('a[href="/files/example.pdf"]');
  expect(link).toHaveAttribute("download");
  expect(link).toHaveTextContent("Example document");
  expect(link).toHaveTextContent("PDF");
});
