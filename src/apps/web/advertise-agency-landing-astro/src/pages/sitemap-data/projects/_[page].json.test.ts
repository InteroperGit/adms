// Validate generated project sitemap pages against the configured page size.
// @vitest-environment node
import type { APIContext } from "astro";
import { expect, it } from "vitest";
import { projectRecords } from "@/content/features/catalog/projects";
import { site } from "@/content/site";
import { getVisibleProjects } from "@/validation/policies/projectPublication";
import { GET, getStaticPaths } from "./[page].json";

it("generates only additional pages of published project links", async () => {
  const projects = getVisibleProjects(projectRecords, "production");
  const paths = await getStaticPaths(
    {} as Parameters<typeof getStaticPaths>[0],
  );
  const pageSize = site.sitemap.itemsPerGroup;
  const expectedPageCount = Math.ceil(projects.length / pageSize);

  expect(paths).toHaveLength(Math.max(expectedPageCount - 1, 0));
  for (const entry of paths) {
    const response = await GET({ props: entry.props } as APIContext);
    const data = (await response.json()) as {
      items: { label: string; href: string }[];
      page: number;
      pageCount: number;
    };
    const start = (data.page - 1) * pageSize;

    expect(data.pageCount).toBe(expectedPageCount);
    expect(data.items).toHaveLength(
      Math.min(pageSize, projects.length - start),
    );
    expect(data.items).toEqual(
      projects.slice(start, start + pageSize).map((project) => ({
        label: project.title,
        href: `/projects/${project.id}/`,
      })),
    );
  }
});
