const jsonPaths = new Map(
  [
    "site/data/aboutMedia.json",
    "site/content/sections/about.json",
    "site/content/sections/businessSolutions.json",
    "site/data/businessSolutions.json",
    "site/content/sections/faq.json",
    "site/data/faq.json",
    "site/content/sections/introduction.json",
    "site/content/pages/notFound.json",
    "site/content/pages/services.json",
    "site/content/pages/legal/privacyPolicy.json",
    "site/content/pages/legal/termsOfUse.json",
    "site/content/sections/offers.json",
    "site/content/sections/orderInquiry.json",
    "site/content/sections/orderingProcess.json",
    "site/content/sections/pricing.json",
    "site/data/pricing.json",
    "site/content/sections/productionAndGuarantees.json",
    "site/content/sections/services.json",
    "site/data/company.json",
    "site/data/productionAndGuarantees.json",
    "site/data/projectCategories.json",
    "site/data/projects.json",
    "site/data/reviews.json",
    "site/data/services.json",
    "site/settings/icons.json",
    "site/settings/home.json",
    "site/settings/about.json",
    "site/settings/navigation.json",
    "site/settings/integrations.json",
    "site/content/sections/projects.json",
    "site/content/sections/reviews.json",
    "site/content/sections/contacts.json",
    "site/settings/site.json",
  ].map((path) => [path, path]),
);
const mdxPaths = new Set([
  "articles/projects/1.mdx",
  "articles/services/starter-service.mdx",
]);
const EXPECTED_JSON_COUNT = 33;
const EXPECTED_MDX_COUNT = 2;
const MANIFEST_SCHEMA_VERSION = "1.0.0";
const JSON_FILENAME_PATTERN = /^[a-z][A-Za-z0-9]*\.json$/;
const ARTICLES_PATH_PREFIX = "articles/";
const JSON_KIND = "json";
const MDX_KIND = "mdx";

function fail(message) {
  throw new Error(`Content manifest is invalid: ${message}`);
}

export function validateContentManifest(manifest) {
  const hasRequiredManifestShape =
    manifest?.schemaVersion === MANIFEST_SCHEMA_VERSION &&
    Array.isArray(manifest.files);
  if (!hasRequiredManifestShape) {
    fail("schemaVersion 1.0.0 and files are required");
  }

  const paths = new Set();
  const outputs = new Set();
  const domains = new Set();
  for (const [index, entry] of manifest.files.entries()) {
    const hasRequiredEntryShape =
      !entry ||
      typeof entry.path !== "string" ||
      typeof entry.output !== "string";
    if (hasRequiredEntryShape) {
      fail(`files[${index}] must define path and output`);
    }
    let domain;
    const isJsonEntry = entry.kind === JSON_KIND;
    const isMdxEntry = entry.kind === MDX_KIND;
    if (isJsonEntry) {
      const hasValidJsonFilename = JSON_FILENAME_PATTERN.test(
        entry.path.split("/").at(-1),
      );
      if (!hasValidJsonFilename) {
        fail(`files[${index}] JSON filename must use camelCase`);
      }
      const pathDomain = jsonPaths.get(entry.path);
      const outputDomain = jsonPaths.get(entry.output);
      const hasApprovedJsonPaths = Boolean(pathDomain && outputDomain);
      if (!hasApprovedJsonPaths) {
        fail(`files[${index}] uses an unknown JSON path`);
      }
      const usesApprovedJsonLayout =
        entry.path === entry.output && pathDomain === outputDomain;
      if (!usesApprovedJsonLayout) {
        fail(
          `files[${index}] path and output must use the same approved layout`,
        );
      }
      domain = pathDomain;
    } else if (isMdxEntry) {
      const usesApprovedMdxLayout =
        mdxPaths.has(entry.path) && entry.path === entry.output;
      if (!usesApprovedMdxLayout) {
        fail(`files[${index}] uses an unknown MDX starter path`);
      }
      domain = entry.path;
    } else {
      fail(`files[${index}].kind must be json or mdx`);
    }

    const hasDuplicatePath = paths.has(entry.path);
    if (hasDuplicatePath) {
      fail(`duplicate path: ${entry.path}`);
    }
    const hasDuplicateOutput = outputs.has(entry.output);
    if (hasDuplicateOutput) {
      fail(`duplicate output: ${entry.output}`);
    }
    const hasDuplicateDomain = domains.has(domain);
    if (hasDuplicateDomain) {
      fail(`duplicate content domain: ${domain}`);
    }
    paths.add(entry.path);
    outputs.add(entry.output);
    domains.add(domain);
  }

  const jsonCount = manifest.files.filter(
    (entry) => entry.kind === JSON_KIND,
  ).length;
  const mdxCount = manifest.files.filter(
    (entry) => entry.kind === MDX_KIND,
  ).length;
  const hasExpectedFileCounts =
    jsonCount === EXPECTED_JSON_COUNT && mdxCount === EXPECTED_MDX_COUNT;
  if (!hasExpectedFileCounts) {
    fail(
      `manifest must contain ${EXPECTED_JSON_COUNT} JSON files and ` +
        `${EXPECTED_MDX_COUNT} MDX starters`,
    );
  }
  return manifest.files;
}

export function fixtureSourcePath(entry) {
  const isArticlePath = entry.path.startsWith(ARTICLES_PATH_PREFIX);
  if (isArticlePath) {
    return `site/${entry.path}`;
  }
  return entry.path;
}
