// @vitest-environment node
import { expect, it } from "vitest";
import { buildProject } from "@tests/helpers/fixtures";
import type { Service } from "@/types/catalog/services";
import {
  createProjectPageViewModel,
  createServicePageViewModel,
} from "./articlePageViewModel";

it("keeps project publication, SEO, and owner context together", () => {
  const model = createProjectPageViewModel(
    buildProject({ status: "draft", category: "branding" }),
  );
  expect(model).toEqual({
    articleStatus: "draft",
    noindex: true,
    context: {
      id: "synthetic-project-1",
      category: "branding",
      published: false,
    },
  });
});

it("keeps service publication, SEO, and owner context together", () => {
  const project = buildProject();
  const service: Service = {
    id: "service-1",
    name: "Service",
    description: "Description",
    status: "published",
    article: { ...project.article, status: "published" },
  };
  const model = createServicePageViewModel(service);
  expect(model.noindex).toBe(false);
  expect(model.articleStatus).toBe("published");
  expect(model.context).toMatchObject({
    id: "service-1",
    published: true,
  });
  expect(model.context).not.toHaveProperty("category");
});
