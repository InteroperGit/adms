import type { Loader } from "astro/loaders";

const ROOT_META_KEY = "content-root";

/** Discard cached entries when a collection switches its source directory. */
export function isolateLoaderRoot(loader: Loader, root: string): Loader {
  return {
    ...loader,
    async load(context) {
      if (context.meta.get(ROOT_META_KEY) !== root) {
        context.store.clear();
      }
      await loader.load(context);
      context.meta.set(ROOT_META_KEY, root);
    },
  };
}
