# `src/scripts/`

[Back to the project file index](project-index.md)

- [`src/scripts/chartRuntime.test.ts`](../../src/scripts/chartRuntime.test.ts) —
  Checks `registers shared components and the canvas renderer` and
  `omits the single-series legend and respects reduced motion`.
- [`src/scripts/chartRuntime.ts`](../../src/scripts/chartRuntime.ts) — Exposes
  `renderChart`.
- [`src/scripts/echarts.d.ts`](../../src/scripts/echarts.d.ts) — Implements
  browser behavior in `echarts/lib/chart/bar`, `echarts/lib/chart/line`,
  `echarts/lib/chart/pie`.
- [`src/scripts/homepageReveal.test.ts`](../../src/scripts/homepageReveal.test.ts)
  — Checks `leaves sections readable when observers are unavailable` and
  `reveals pending sections and removes listeners when done`.
- [`src/scripts/homepageReveal.ts`](../../src/scripts/homepageReveal.ts) —
  Exposes `initializeHomepageReveal`.
