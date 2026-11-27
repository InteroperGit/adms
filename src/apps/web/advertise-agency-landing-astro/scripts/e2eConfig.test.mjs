// The fixture build must not bundle provisioned runtime images.
import assert from "node:assert/strict";
import { test } from "node:test";
import config from "./e2eConfig.mjs";

test("excludes generated media from asset glob imports", () => {
  const plugin = config.vite.plugins.find(
    (item) => item.name === "exclude-runtime-media-from-e2e",
  );
  const source = 'import.meta.glob("/src/assets/**/*.jpg")';

  assert.match(plugin.transform(source), /!\/src\/assets\/generated\/\*\*/);
  assert.equal(plugin.transform("const value = 1"), undefined);
});
