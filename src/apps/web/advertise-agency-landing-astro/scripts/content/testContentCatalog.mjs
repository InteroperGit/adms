import { fixtureSourcePath } from "./testFixtureContentPath.mjs";
// Verify deterministic generation and rejection of unsafe source packages.
import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validateContentManifest } from "./validateTemplateManifest.mjs";
import { generateContentCatalog } from "./generateContentCatalog.mjs";
import { prepareCiContent } from "./prepareCiContent.mjs";

const manifest = {
  schemaVersion: "1.0.0",
  files: [
    {
      path: "site/settings/site.json",
      kind: "json",
      output: "site/settings/site.json",
    },
    {
      path: "site/content/sections/about.json",
      kind: "json",
      output: "site/content/sections/about.json",
    },
    {
      path: "articles/service.mdx",
      kind: "mdx",
      output: "articles/service.mdx",
    },
  ],
};

async function createSource(root, files) {
  await mkdir(join(root, "site/settings"), { recursive: true });
  await mkdir(join(root, "site/content/sections"), { recursive: true });
  await mkdir(join(root, "site/data"), { recursive: true });
  await mkdir(join(root, "articles"), { recursive: true });
  await writeFile(
    join(root, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  for (const [path, content] of Object.entries(files)) {
    await writeFile(join(root, path), content);
  }
}

async function expectFailure(action, message) {
  await assert.rejects(action, (error) => {
    assert.match(error.message, new RegExp(message));
    return true;
  });
}

async function expectAbsent(path) {
  await assert.rejects(readFile(path), { code: "ENOENT" });
}

const workspace = await mkdtemp(join(tmpdir(), "content-catalog-"));
try {
  const complete = join(workspace, "complete");
  await createSource(complete, {
    "site/settings/site.json": JSON.stringify({
      title: "PLACEHOLDER_TITLE",
      image: "media/example.webp",
    }),
    "site/content/sections/about.json": JSON.stringify({
      title: "ABOUT_TITLE",
    }),
    "articles/service.mdx": "export const unsafe = true;\n",
  });
  const output = join(workspace, "output");
  await generateContentCatalog(complete, output);
  const first = await readFile(join(output, "site/settings/site.json"), "utf8");
  assert.equal(
    first,
    '{\n  "title": "PLACEHOLDER_TITLE",\n' +
      '  "image": "/media/example.webp"\n}\n',
  );
  assert.equal(
    await readFile(join(output, "articles/service.mdx"), "utf8"),
    "export const unsafe = true;\n",
  );
  assert.equal(
    await readFile(join(output, "site/content/sections/about.json"), "utf8"),
    '{\n  "title": "ABOUT_TITLE"\n}\n',
  );
  assert.equal(
    await readFile(join(output, "site/site/content/sections/about.json")).catch(
      () => null,
    ),
    null,
  );
  const firstManifest = await readFile(join(output, "manifest.json"), "utf8");
  await assert.rejects(
    () => generateContentCatalog(complete, output),
    /output is not empty/,
  );
  await generateContentCatalog(complete, output, { force: true });
  assert.equal(
    await readFile(join(output, "manifest.json"), "utf8"),
    firstManifest,
  );

  await expectFailure(
    () => generateContentCatalog(complete, complete),
    "outside the template source directory",
  );

  const duplicateOutput = join(workspace, "duplicate-output");
  const duplicateManifest = {
    ...manifest,
    files: manifest.files.map((entry) => ({ ...entry, output: "same.json" })),
  };
  await writeFile(
    join(complete, "manifest.json"),
    `${JSON.stringify(duplicateManifest, null, 2)}\n`,
  );
  await expectFailure(
    () => generateContentCatalog(complete, duplicateOutput),
    "duplicate manifest output",
  );
  await writeFile(
    join(complete, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );

  const incomplete = join(workspace, "incomplete");
  await mkdir(incomplete, { recursive: true });
  await writeFile(join(incomplete, "manifest.json"), JSON.stringify(manifest));
  await expectFailure(
    () => generateContentCatalog(incomplete, join(workspace, "missing")),
    "missing",
  );

  const forbidden = join(workspace, "forbidden");
  await createSource(forbidden, {
    "site/settings/site.json": JSON.stringify({ apiKey: "DO_NOT_COMMIT" }),
    "site/content/sections/about.json": JSON.stringify({
      title: "ABOUT_TITLE",
    }),
    "articles/service.mdx": "# TEST_ARTICLE",
  });
  await expectFailure(
    () => generateContentCatalog(forbidden, join(workspace, "unsafe")),
    "forbidden",
  );

  const productionManifest = JSON.parse(
    await readFile("data/templates/manifest.json", "utf8"),
  );
  assert.equal(
    validateContentManifest(productionManifest),
    productionManifest.files,
  );
  assert.equal(
    fixtureSourcePath({ path: "site/settings/site.json" }),
    "site/settings/site.json",
  );

  const legacyManifest = structuredClone(productionManifest);
  const legacyEntry = legacyManifest.files.find(
    (entry) => entry.kind === "json",
  );
  legacyEntry.path = "config/site.json";
  legacyEntry.output = legacyEntry.path;
  assert.throws(
    () => validateContentManifest(legacyManifest),
    /unknown JSON path/,
  );

  const oldNavigation = structuredClone(productionManifest);
  const navigationEntry = oldNavigation.files.find(
    (entry) => entry.path === "site/settings/navigation.json",
  );
  assert.ok(navigationEntry);
  navigationEntry.path = "site/content/navigation.json";
  navigationEntry.output = navigationEntry.path;
  assert.throws(
    () => validateContentManifest(oldNavigation),
    /unknown JSON path/,
  );

  const hyphenatedManifest = structuredClone(productionManifest);
  const renamedEntry = hyphenatedManifest.files.find(
    (entry) => entry.path === "site/content/sections/projects.json",
  );
  renamedEntry.path = "site/pages/project-catalog.json";
  renamedEntry.output = renamedEntry.path;
  assert.throws(
    () => validateContentManifest(hyphenatedManifest),
    /JSON filename must use camelCase/,
  );

  const duplicatePath = structuredClone(productionManifest);
  duplicatePath.files.push({
    path: "site/content/sections/about.json",
    kind: "json",
    output: "site/content/sections/about.json",
  });
  assert.throws(() => validateContentManifest(duplicatePath), /duplicate path/);

  const unknownPath = structuredClone(productionManifest);
  unknownPath.files.find((entry) => entry.kind === "json").path =
    "site/unapproved/unknown.json";
  assert.throws(
    () => validateContentManifest(unknownPath),
    /unknown JSON path/,
  );

  const templateRoot = join(workspace, "templates");
  const fixtureRoot = join(workspace, "fixtures");
  await cp("data/templates", templateRoot, { recursive: true });
  await cp("tests/fixtures/content/site", join(fixtureRoot, "site"), {
    recursive: true,
  });
  await mkdir(join(templateRoot, "site/settings"), { recursive: true });
  await mkdir(join(fixtureRoot, "site/settings"), { recursive: true });
  const ciOutput = join(workspace, "ci-content");
  await prepareCiContent({ templateRoot, fixtureRoot, outputRoot: ciOutput });
  const sections = productionManifest.files.filter((entry) =>
    entry.path.startsWith("site/content/sections/"),
  );
  assert.equal(sections.length, 13);
  for (const entry of sections) {
    assert.equal(
      await readFile(join(ciOutput, "data", entry.output), "utf8"),
      await readFile(join(fixtureRoot, entry.path), "utf8"),
    );
    const oldPath = entry.path.replace("/sections/", "/");
    await expectAbsent(join(ciOutput, "data", oldPath));
    const oldManifest = structuredClone(productionManifest);
    const oldEntry = oldManifest.files.find((item) => item.path === entry.path);
    oldEntry.path = oldPath;
    oldEntry.output = oldPath;
    assert.throws(
      () => validateContentManifest(oldManifest),
      /unknown JSON path/,
    );
  }
  assert.equal(
    await readFile(join(ciOutput, "data/site/settings/site.json"), "utf8"),
    await readFile(join(fixtureRoot, "site/settings/site.json"), "utf8"),
  );
  assert.equal(
    await readFile(
      join(ciOutput, "data/articles/projects/synthetic-project-1.mdx"),
      "utf8",
    ),
    await readFile(
      join(fixtureRoot, "site/articles/projects/synthetic-project-1.mdx"),
      "utf8",
    ),
  );
  for (const file of ["obyomnye-konstruktsii.mdx", "vyveski.json"]) {
    const path = `articles/services/${file}`;
    assert.equal(
      await readFile(join(ciOutput, "data", path), "utf8"),
      await readFile(join(fixtureRoot, "site", path), "utf8"),
    );
  }
  await expectAbsent(join(ciOutput, "site/settings/site.json"));
  await expectAbsent(
    join(ciOutput, "data/articles/projects/starter-project.mdx"),
  );
  await expectAbsent(
    join(ciOutput, "articles/projects/synthetic-project-1.mdx"),
  );
  assert.equal(
    await readFile(join(ciOutput, "type-contracts/about.ts")).catch(() => null),
    null,
  );
  await writeFile(join(ciOutput, "preserve.txt"), "keep\n");
  await assert.rejects(
    () => prepareCiContent({ templateRoot, fixtureRoot, outputRoot: ciOutput }),
    /destination is not empty/,
  );
  assert.equal(
    await readFile(join(ciOutput, "preserve.txt"), "utf8"),
    "keep\n",
  );

  console.log("Content catalog fixtures passed.");
} finally {
  await rm(workspace, { recursive: true, force: true });
}
