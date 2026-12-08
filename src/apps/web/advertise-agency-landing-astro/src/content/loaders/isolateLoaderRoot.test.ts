import { expect, it, vi } from "vitest";
import type { Loader, LoaderContext } from "astro/loaders";
import { isolateLoaderRoot } from "./isolateLoaderRoot";

it("clears cached entries only when the source root changes", async () => {
  const metadata = new Map<string, string>();
  const clear = vi.fn();
  const load = vi.fn(async () => {});
  const context = {
    meta: metadata,
    store: { clear },
  } as unknown as LoaderContext;
  const loader: Loader = { name: "fixture", load };

  await isolateLoaderRoot(loader, "/first").load(context);
  await isolateLoaderRoot(loader, "/first").load(context);
  await isolateLoaderRoot(loader, "/second").load(context);

  expect(clear).toHaveBeenCalledTimes(2);
  expect(load).toHaveBeenCalledTimes(3);
  expect(metadata.get("content-root")).toBe("/second");
});

it("retries the cache reset if loading fails", async () => {
  const metadata = new Map([["content-root", "/first"]]);
  const clear = vi.fn();
  const context = {
    meta: metadata,
    store: { clear },
  } as unknown as LoaderContext;
  const loader: Loader = {
    name: "fixture",
    load: vi.fn().mockRejectedValueOnce(new Error("load failed")),
  };

  await expect(
    isolateLoaderRoot(loader, "/second").load(context),
  ).rejects.toThrow("load failed");
  expect(clear).toHaveBeenCalledOnce();
  expect(metadata.get("content-root")).toBe("/first");
});
