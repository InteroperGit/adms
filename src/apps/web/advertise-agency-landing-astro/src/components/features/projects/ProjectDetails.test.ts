// Verify project client fields and optional milestone date.
// @vitest-environment node
import { expect, it } from "vitest";
import { buildProject } from "@tests/helpers/fixtures";
import { render } from "@tests/helpers/render";
import Component from "@/components/features/projects/ProjectDetails.astro";

it("renders the supplied client and valid date metadata", async () => {
  const project = buildProject({
    client: "North Market",
    date: "2025-04-18",
  });
  const body = await render(Component, { project });

  expect(
    body.querySelector(".project-detail > .project-meta"),
  ).toBeInTheDocument();
  expect(body.querySelector("dt")?.textContent).toBe("Заказчик");
  expect(body.querySelector("dd")?.textContent).toBe("North Market");
  expect(body.querySelector("time")?.getAttribute("datetime")).toBe(
    "2025-04-18",
  );
  expect(body.querySelector("time")?.textContent).toBe("2025-04-18");
});

it("keeps each description-list entry as an explicit dt/dd pair", async () => {
  const body = await render(Component, { project: buildProject() });
  const list = body.querySelector("dl.project-meta");
  const pairs = [
    ...(list?.querySelectorAll(":scope > .project-meta__pair") ?? []),
  ];

  expect(pairs).toHaveLength(2);
  for (const pair of pairs) {
    expect(pair.querySelectorAll(":scope > dt")).toHaveLength(1);
    expect(pair.querySelectorAll(":scope > dd")).toHaveLength(1);
  }
});

it("renders an anonymized client label", async () => {
  const body = await render(Component, {
    project: buildProject({ client: "Client 4" }),
  });

  expect(body.querySelector("dd")?.textContent).toBe("Client 4");
});

it("shows the fallback when a project date is not provided", async () => {
  const body = await render(Component, {
    project: buildProject({ date: undefined }),
  });

  expect(body.querySelector("time")).toBeNull();
  expect(body.textContent).toContain("Уточняется");
});
