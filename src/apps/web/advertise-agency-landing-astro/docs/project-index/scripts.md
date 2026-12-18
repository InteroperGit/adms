# `scripts/`

[Back to the project file index](project-index.md)

- [`scripts/README.md`](../../scripts/README.md)
- [`scripts/build-tools/buildMode.mjs`](../../scripts/build-tools/buildMode.mjs)
  — Runs `mode`, `node`, `run`.
- [`scripts/build-tools/devMode.mjs`](../../scripts/build-tools/devMode.mjs) —
  Runs `command`, `astroArgs`, `child`.
- [`scripts/build-tools/prepareImages.mjs`](../../scripts/build-tools/prepareImages.mjs)
  — Exposes `prepareImages`.
- [`scripts/build-tools/prepareImages.test.mjs`](../../scripts/build-tools/prepareImages.test.mjs)
  — Checks `stages nested media and clears stale files` and
  `clears generated inputs when no runtime media exists`.
- [`scripts/checks/checkComponentTests.mjs`](../../scripts/checks/checkComponentTests.mjs)
  — Runs `root`, `testPattern`, `violations`, `walk`.
- [`scripts/checks/verify.mjs`](../../scripts/checks/verify.mjs) — Runs
  `packageManager`, `checks`.
- [`scripts/checks/verifyAstroStyles.mjs`](../../scripts/checks/verifyAstroStyles.mjs)
  — Exposes `unscopedAstroSelectors`.
- [`scripts/checks/verifyAstroStyles.test.mjs`](../../scripts/checks/verifyAstroStyles.test.mjs)
  — Checks `reports global targets and individual branches of a selector list`
  and `permits local targets and descendants inside media queries`.
- [`scripts/checks/verifyBuiltQuality.mjs`](../../scripts/checks/verifyBuiltQuality.mjs)
  — Runs `sitemapLocationPattern`, `distPrefixPattern`, `canonicalPattern`,
  `idPattern`.
- [`scripts/checks/verifyBuiltQuality.test.mjs`](../../scripts/checks/verifyBuiltQuality.test.mjs)
  — Checks `checks canonical routes including Astro's static 404` and
  `reports resource, structure, image and link failures`.
- [`scripts/checks/verifyCoverageThresholds.mjs`](../../scripts/checks/verifyCoverageThresholds.mjs)
  — Runs `reportPath`, `report`, `groups`, `percentage`.
- [`scripts/checks/verifyEncoding.mjs`](../../scripts/checks/verifyEncoding.mjs)
  — Runs `root`, `textExtensions`, `repositoryRoot`, `changedFiles`.
- [`scripts/checks/verifyEncoding.test.mjs`](../../scripts/checks/verifyEncoding.test.mjs)
  — Checks `checks changed files and explicitly named content`.
- [`scripts/checks/verifyExternalAssets.mjs`](../../scripts/checks/verifyExternalAssets.mjs)
  — Exposes `readText`, `urlsIn`, `filesIn`, `expectedType`.
- [`scripts/checks/verifyExternalAssets.test.mjs`](../../scripts/checks/verifyExternalAssets.test.mjs)
  — Checks `extracts URLs and expected media types` and
  `checks responses through a local HTTP server`.
- [`scripts/checks/verifyLeadImageQuality.mjs`](../../scripts/checks/verifyLeadImageQuality.mjs)
  — Exposes `hasValidLeadImage`.
- [`scripts/checks/verifyLeadImageQuality.test.mjs`](../../scripts/checks/verifyLeadImageQuality.test.mjs)
  — Checks `accepts one lead or matching views of the same gallery image` and
  `accepts text-only articles but requires priority for article media`.
- [`scripts/checks/verifyReleaseMetadata.mjs`](../../scripts/checks/verifyReleaseMetadata.mjs)
  — Runs `root`, `siteUrl`, `origin`, `fixedRoutes`.
- [`scripts/content/compileMdxFixture.mjs`](../../scripts/content/compileMdxFixture.mjs)
  — Exposes `compileMdxFixture`.
- [`scripts/content/generateContentCatalog.mjs`](../../scripts/content/generateContentCatalog.mjs)
  — Exposes `generateContentCatalog`.
- [`scripts/content/importTypescript.mjs`](../../scripts/content/importTypescript.mjs)
  — Exposes `moduleURL`.
- [`scripts/content/prepareCiContent.mjs`](../../scripts/content/prepareCiContent.mjs)
  — Exposes `prepareCiContent`.
- [`scripts/content/testContentBlockFixtures.mjs`](../../scripts/content/testContentBlockFixtures.mjs)
  — Runs `validPath`, `invalidPath`, `valid`, `invalid`.
- [`scripts/content/testContentCatalog.mjs`](../../scripts/content/testContentCatalog.mjs)
  — Runs `manifest`, `createSource`, `expectFailure`, `expectAbsent`.
- [`scripts/content/testFixtureContentPath.mjs`](../../scripts/content/testFixtureContentPath.mjs)
  — Exposes `fixtureOutputPath`, `fixtureSourcePath`.
- [`scripts/content/testPublicationPolicy.mjs`](../../scripts/content/testPublicationPolicy.mjs)
  — Runs `fixtureRoot`, `moduleURL`, `policy`, `projects`.
- [`scripts/content/validateTemplateManifest.mjs`](../../scripts/content/validateTemplateManifest.mjs)
  — Exposes `validateContentManifest`.
- [`scripts/content/verifyContentBoundaries.mjs`](../../scripts/content/verifyContentBoundaries.mjs)
  — Runs `root`, `templateRoot`, `repositoryPrefix`, `forbidden`.
- [`scripts/content/verifyContentInvariants.mjs`](../../scripts/content/verifyContentInvariants.mjs)
  — Runs `directory`, `productionFiles`, `files`, `urlFields`.
- [`scripts/e2e/e2eConfig.mjs`](../../scripts/e2e/e2eConfig.mjs) — Loads
  `../../astro.config.mjs`.
- [`scripts/e2e/e2eConfig.test.mjs`](../../scripts/e2e/e2eConfig.test.mjs) —
  Checks `excludes generated media from asset glob imports`.
- [`scripts/e2e/e2eServer.mjs`](../../scripts/e2e/e2eServer.mjs) — Runs `env`,
  `astro`, `configFile`, `child`.
- [`scripts/e2e/prepareE2eContent.mjs`](../../scripts/e2e/prepareE2eContent.mjs)
  — Runs `root`, `sourcePaths`, `fixturePaths`, `templates`.
- [`scripts/maintenance/cleanTemp.mjs`](../../scripts/maintenance/cleanTemp.mjs)
  — Exposes `cleanTemporaryFiles`.
- [`scripts/maintenance/cleanTemp.test.mjs`](../../scripts/maintenance/cleanTemp.test.mjs)
  — Checks `preview lists cleanup targets without deleting files` and
  `apply removes only standard targets`.
