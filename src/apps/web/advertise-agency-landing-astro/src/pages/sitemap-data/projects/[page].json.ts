// Generate static JSON pages for published project links after the first page.
import type { APIRoute, GetStaticPaths } from "astro";
import { projectRecords } from "@/content/features/catalog/projects";
import { site } from "@/content/site";
import { getVisibleProjects } from "@/validation/policies/projectPublication";

const publishedProjects = getVisibleProjects(projectRecords, "production");
const pageSize = site.sitemap.itemsPerGroup;
const pageCount = Math.ceil(publishedProjects.length / pageSize);

export const getStaticPaths: GetStaticPaths = () =>
  Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => {
    const page = index + 2;
    const start = (page - 1) * pageSize;
    const items = publishedProjects
      .slice(start, start + pageSize)
      .map((project) => ({
        label: project.title,
        href: `/projects/${project.id}/`,
      }));

    return {
      params: { page: String(page) },
      props: { items, page, pageCount },
    };
  });

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
