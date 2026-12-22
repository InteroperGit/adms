// Keep byte fingerprint lookup separate from image resolution and rendering.
const fingerprints = import.meta.glob<string>(
  "/src/assets/**/*.{avif,gif,jpeg,jpg,png,svg,webp}",
  { eager: true, query: "?fingerprint", import: "default" },
);

/** Return the fingerprint for a pre-allowlisted local asset import. */
export function getImageFingerprint(assetPath: string) {
  const fingerprint = fingerprints[assetPath];
  if (!fingerprint) {
    throw new Error(`Image asset not found: ${assetPath}`);
  }
  return fingerprint;
}

/** Add or replace a fingerprint without dropping existing URL metadata. */
export function withFingerprint(src: string, fingerprint: string) {
  const url = new URL(src, "http://astro.local");
  url.searchParams.set("v", fingerprint);
  return `${url.pathname}${url.search}${url.hash}`;
}
