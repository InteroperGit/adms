// Resolve fingerprints only for Vite imports rooted in the project's assets.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

const fingerprintQuery = "fingerprint";

export function createImageVersionPlugin({
  projectRoot = process.cwd(),
  generatedRoot = path.resolve(projectRoot, "src/assets/generated"),
} = {}) {
  const assetRoot = path.resolve(projectRoot, "src/assets");
  const publicManifest = path.resolve(generatedRoot, "public-assets.json");
  const publicResolver = path.resolve(
    projectRoot,
    "src/components/ui/media/resolvePublicImageUrl.ts",
  );

  return {
    name: "image-content-fingerprint",
    enforce: "pre",
    configureServer(server) {
      server.watcher.add(publicManifest);
    },
    hotUpdate({ file, modules }) {
      if (path.resolve(file) !== publicManifest) {
        return;
      }
      // The glob's imported filenames changed, so rebuild its server map.
      const resolvers =
        this.environment.moduleGraph.getModulesByFile(publicResolver);
      return [...modules, ...(resolvers ?? [])];
    },
    async load(id) {
      const queryIndex = id.indexOf("?");
      if (queryIndex < 0) {
        return null;
      }

      const query = new URLSearchParams(id.slice(queryIndex + 1));
      if (!query.has(fingerprintQuery)) {
        return null;
      }

      const filePath = path.resolve(id.slice(0, queryIndex));
      const relativePath = path.relative(assetRoot, filePath);
      if (
        relativePath === "" ||
        relativePath === ".." ||
        relativePath.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativePath)
      ) {
        throw new Error("Image fingerprints are restricted to src/assets");
      }

      this.addWatchFile(filePath);
      const bytes = await readFile(filePath);
      const fingerprint = createHash("sha256")
        .update(bytes)
        .digest("hex")
        .slice(0, 16);
      return `export default ${JSON.stringify(fingerprint)};`;
    },
  };
}
