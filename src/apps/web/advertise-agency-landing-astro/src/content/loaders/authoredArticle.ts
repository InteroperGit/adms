export interface AuthoredArticleSource {
  format: "json" | "mdx";
  entry?: string;
}

interface ResolveAuthoredArticleOptions<TEntry, TArticle> {
  ownerId: string;
  source: AuthoredArticleSource;
  entries: ReadonlyMap<string, TEntry>;
  loadJson: () => Promise<TArticle>;
  isMatchingEntry?: (entry: TEntry, ownerId: string) => boolean;
  mismatchMessage: (ownerId: string, entryId: string) => string;
  missingMessage: (ownerId: string) => string;
  loadMdxContent: (entry: TEntry) => Promise<unknown>;
  parseMdx: (entry: TEntry, content: unknown) => Promise<TArticle> | TArticle;
}

/** Resolve one authored article source without falling back between formats. */
export async function resolveAuthoredArticle<TEntry, TArticle>({
  ownerId,
  source,
  entries,
  loadJson,
  isMatchingEntry = () => true,
  mismatchMessage,
  missingMessage,
  loadMdxContent,
  parseMdx,
}: ResolveAuthoredArticleOptions<TEntry, TArticle>): Promise<TArticle> {
  if (source.entry && source.entry !== ownerId) {
    throw new Error(mismatchMessage(ownerId, source.entry));
  }
  if (source.format === "json") {
    return loadJson();
  }
  if (!source.entry) {
    throw new Error(missingMessage(ownerId));
  }
  const entry = entries.get(source.entry);
  if (!entry || !isMatchingEntry(entry, ownerId)) {
    throw new Error(missingMessage(ownerId));
  }
  return parseMdx(entry, await loadMdxContent(entry));
}
