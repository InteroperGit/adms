// Resolve public image paths only through prepared, versioned asset imports.
const VERSIONED_ASSET_PATTERN = /\.[a-f0-9]{16}(?=\.[^/.]+$)/;
const QUERY_OR_FRAGMENT_PATTERN = /[?#]/;

const publicAssetPrefix = "/src/assets/generated/public";
const publicAssets = import.meta.glob<string>(
  "/src/assets/generated/public/**/*",
  { eager: true, query: "?url&no-inline", import: "default" },
);

/** Build a logical-path lookup from the prepared asset imports. */
export function createPublicImageResolver(assets: Record<string, string>) {
  const urls = new Map<string, string>();
  for (const [path, url] of Object.entries(assets)) {
    if (!path.startsWith(`${publicAssetPrefix}/`)) {
      continue;
    }
    const generatedPath = path.slice(publicAssetPrefix.length);
    if (!VERSIONED_ASSET_PATTERN.test(generatedPath)) {
      continue;
    }
    const logicalPath = generatedPath.replace(VERSIONED_ASSET_PATTERN, "");
    urls.set(logicalPath, url);
  }

  return (src: string) => {
    if (!src.startsWith("/") || src.startsWith("//")) {
      return src;
    }
    const suffixIndex = src.search(QUERY_OR_FRAGMENT_PATTERN);
    const pathname = suffixIndex < 0 ? src : src.slice(0, suffixIndex);
    const suffix = suffixIndex < 0 ? "" : src.slice(suffixIndex);
    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(pathname);
    } catch {
      return src;
    }
    const url = urls.get(decodedPath);
    if (!url) {
      return src;
    }
    if (suffix.startsWith("?") && url.includes("?")) {
      return `${url}&${suffix.slice(1)}`;
    }
    return `${url}${suffix}`;
  };
}

/** Preserve unrecognized links and their existing fallback behavior. */
export const resolvePublicImageUrl = createPublicImageResolver(publicAssets);
