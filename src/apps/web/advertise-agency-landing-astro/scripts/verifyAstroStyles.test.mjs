import assert from "node:assert/strict";
import test from "node:test";
import { unscopedAstroSelectors } from "./verifyAstroStyles.mjs";

const filename = "src/Example.astro";
const check = (css) =>
  unscopedAstroSelectors(
    filename,
    `<div class="container"></div><style>${css}</style>`,
  );

test("reports global targets and individual branches of a selector list", () => {
  assert.deepEqual(check(".container, :global(a) { color: red }"), [
    `${filename}: a`,
  ]);
  assert.deepEqual(check(":global(body):has(.container) { color: red }"), [
    `${filename}: body:has(.container)`,
  ]);
  assert.deepEqual(check(":global(a) { color: red }"), [`${filename}: a`]);
  const [siblingError] = check(".container + :global(a) { color: red }");
  assert.match(siblingError, /^src\/Example\.astro: \.container\[.+\] \+ a$/);
});

test("permits local targets and descendants inside media queries", () => {
  assert.deepEqual(
    check(`
    @media (width > 600px) {
      @supports (display: grid) {
        .container :global(a), .container:hover { color: red }
      }
    }
  `),
    [],
  );
});
