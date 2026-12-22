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
  assert.match(
    plugin.transform(source),
    /!\/src\/assets\/e2e-generated\/!\(preview\)\/\*\*/,
  );
  assert.match(
    plugin.transform('import.meta.glob("/src/assets/generated/public/**/*")'),
    /\/src\/assets\/e2e-generated\/preview\/public\/\*\*\/\*/,
  );
  assert.equal(plugin.transform("const value = 1"), "const value = 1");
});
