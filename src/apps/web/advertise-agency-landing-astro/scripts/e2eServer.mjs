// Build deterministic versioned fixtures, then let Playwright own preview.
import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { preview } from "astro";
import { prepareImages } from "./prepareImages.mjs";
import {
  fixtureSourcePath,
  validateContentManifest,
} from "./lib/contentManifest.mjs";
import {
  getContentPaths,
  resolveContentPath,
} from "../src/content/contentPaths.mjs";

const root = resolve("output/playwright/content");
const sourcePaths = getContentPaths();
const fixturePaths = getContentPaths(
  { ...process.env, E2E_CONTENT_ROOT: root },
  { contentRoot: root },
);
const templates = JSON.parse(
  await readFile("data/templates/manifest.json", "utf8"),
);
const overrides = JSON.parse(
  await readFile("tests/fixtures/content/e2eOverrides.json", "utf8"),
);
for (const entry of validateContentManifest(templates)) {
  const path = entry.output ?? entry.path;
  if (entry.kind === "mdx") {
    const target = resolveContentPath(path, fixturePaths);
    await mkdir(dirname(target), { recursive: true });
    await cp(
      resolve(sourcePaths.catalogFixtureRoot, fixtureSourcePath(entry)),
      target,
    );
    continue;
  }
  const value = JSON.parse(
    await readFile(
      resolve(sourcePaths.catalogFixtureRoot, fixtureSourcePath(entry)),
      "utf8",
    ),
  );
  if (path === "site/settings/integrations.json") {
    value.submission.enabled = true;
    if (process.env.E2E_SETUP_MODE === "1") {
      value.yandexMap.enabled = true;
      value.yandexReviews.enabled = true;
    }
  }
  if (
    path === "site/settings/site.json" &&
    process.env.E2E_SETUP_MODE === "1"
  ) {
    value.mode = "setup";
  }
  if (path === "site/content/services.json") {
    value.copyApproved = overrides.services.copyApproved;
  }
  if (path === "site/data/services.json") {
    const itemOverride = overrides.services.item;
    const service = value.items.find((item) => item.id === itemOverride.id);
    if (!service) {
      throw new Error(`E2E service not found: ${itemOverride.id}`);
    }
    service.confirmed = itemOverride.confirmed;
    service.copyApproved = itemOverride.copyApproved;
    service.image = { ...service.image, ...itemOverride.image };
    service.article = { ...service.article, ...itemOverride.article };
  }
  if (path === "site/data/projects.json") {
    const project = value.find((item) => item.id === 1);
    if (!project) {
      throw new Error("E2E project not found: 1");
    }
    project.article.content.push(...overrides.projectBlocks);
  }
  if (path === "site/content/productionAndGuarantees.json") {
    // Publish just two synthetic panels for browser interaction checks.
    value.copyApproved = true;
    value.approvalSource = "Synthetic E2E fixture";
    value.productionOperations[0].approval = "approved";
    value.warrantyTerms[0].approval = "approved";
    value.warrantyTerms[0].sourceType = "agency-workmanship";
  }
  if (path === "site/content/pricing.json") {
    const example = value.items[0];
    value.copyApproved = true;
    value.approvalSource = "Synthetic E2E fixture";
    example.price.context = "current";
    example.price.asOf = "2026-01-01";
    example.approval = {
      specifications: true,
      copy: true,
      price: true,
      reference: "Synthetic E2E fixture",
      verifiedAt: "2026-01-01",
    };
    example.image.approved = true;
    example.image.src = "/src/assets/introduction/storefront-sign.webp";
    value.items.push(
      ...Array.from({ length: 4 }, (_, index) => ({
        ...structuredClone(example),
        id: `sample-${index + 2}`,
        title: `${example.title} ${index + 2}`,
        description: `${example.description} ${"Additional scope. ".repeat(
          index + 1,
        )}`,
        includedWork: [
          ...example.includedWork,
          ...Array.from(
            { length: index + 1 },
            (_, item) => `Additional work ${item + 1}`,
          ),
        ],
      })),
    );
  }
  if (path === "site/content/businessSolutions.json") {
    const fixture = overrides.businessSolutions;
    const item = value.items[0];
    value.items = Array.from({ length: fixture.solutionCount }, (_, index) => {
      const solution = structuredClone(item);
      solution.id = `e2e-solution-${index + 1}`;
      solution.title = `Synthetic solution ${index + 1}`;
      solution.summary = [`Synthetic summary ${index + 1}`];
      solution.customerTask = [`Synthetic customer task ${index + 1}`];
      solution.solution = [`Synthetic response ${index + 1}`];
      solution.example.title = `Synthetic example ${index + 1}`;
      solution.example.text = [`Synthetic example details ${index + 1}`];
      if (index === fixture.solutionCount - 1) {
        solution.summary = ["Synthetic extended summary. ".repeat(3)];
        solution.customerTask = [
          "Synthetic extended customer task. ".repeat(2),
        ];
        solution.solution = ["Synthetic extended solution. ".repeat(2)];
        solution.example.text = [
          "Synthetic extended example details. ".repeat(2),
        ];
      }
      solution.carousel.options.enabled = true;
      solution.carousel.options.manualNavigation = true;
      solution.carousel.options.arrows = true;
      solution.carousel.itemLabel = "Synthetic solution image";
      solution.carousel.mediaSource = "Synthetic E2E fixture";
      solution.carousel.mediaRights = "Test-only image rights";
      solution.carousel.items = Array.from(
        { length: fixture.imageCount },
        (_, imageIndex) => ({
          ...structuredClone(item.carousel.items[0]),
          id: imageIndex + 1,
          enabled: true,
          image: fixture.image,
          imageAlt: `Synthetic solution image ${imageIndex + 1}`,
          imageWidth: fixture.imageWidth,
          imageHeight: fixture.imageHeight,
        }),
      );
      return solution;
    });
  }
  const target = resolveContentPath(path, fixturePaths);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(value, null, 2));
}
await mkdir(fixturePaths.articleFixtures, { recursive: true });
await cp(sourcePaths.articleFixtures, fixturePaths.articleFixtures, {
  recursive: true,
});
await prepareImages({
  contentRoot: resolve(root, "no-provisioned-runtime-media"),
});

const env = {
  ...process.env,
  E2E_CONTENT_ROOT: "./output/playwright/content",
  PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY: "e2e-public-key",
};
const astro = resolve("node_modules/astro/bin/astro.mjs");
let child;
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    child?.kill(signal);
  });
}
function run(args) {
  return new Promise((accept, reject) => {
    child = spawn(process.execPath, [astro, ...args], {
      env,
      stdio: "inherit",
    });
    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) {
        accept();
      } else {
        reject(new Error(`Astro exited with ${code}`));
      }
    });
  });
}
// Astro writes importer maps to root .astro despite a separate cacheDir.
const sharedAstroFiles = [
  resolve(".astro/content-assets.mjs"),
  resolve(".astro/content-modules.mjs"),
];
const originalAstroFiles = new Map();
for (const file of sharedAstroFiles) {
  try {
    originalAstroFiles.set(file, await readFile(file));
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
}

try {
  await run(["build", "--config", "scripts/e2eConfig.mjs"]);
} finally {
  for (const file of sharedAstroFiles) {
    const original = originalAstroFiles.get(file);
    if (original) {
      await writeFile(file, original);
    } else {
      await rm(file, { force: true });
    }
  }
}
// The API avoids the CLI daemon and leaves existing preview servers alone.
const server = await preview({
  configFile: "scripts/e2eConfig.mjs",
  server: { host: "127.0.0.1", port: 4327 },
});
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, async () => {
    await server.stop();
    process.exit(0);
  });
}
