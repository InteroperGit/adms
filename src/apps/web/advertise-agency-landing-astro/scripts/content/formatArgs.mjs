// Parse the shared formatting scope and mode without accepting silent typos.
export function parseFormatArgs(args) {
  if (
    args.some((arg) => !["content", "--check"].includes(arg)) ||
    new Set(args).size !== args.length
  ) {
    throw new Error("Usage: [content] [--check]");
  }
  return { content: args.includes("content"), check: args.includes("--check") };
}
