// Format JSON string props without allowing authored JavaScript expressions.
import { __debug, format, resolveConfig } from "prettier";
import { JSDOM } from "jsdom";
import { blockComponentTypes } from "../../src/content/loaders/mdxBlocks.mjs";

function jsxNodes(node, result = []) {
  if (node.type === "jsx") {
    result.push(node);
  }
  for (const child of node.children ?? []) {
    jsxNodes(child, result);
  }
  return result;
}

export async function formatMdxBlocks(source, path = "article.mdx") {
  try {
    const { ast } = await __debug.parse(source, { parser: "mdx" });
    const replacements = [];
    for (const node of jsxNodes(ast)) {
      const parsed = await __debug.parse(node.value, { parser: "babel" });
      const element = parsed.ast.program.body[0]?.expression;
      const opening = element?.openingElement;
      if (!opening || !Object.hasOwn(blockComponentTypes, opening.name?.name)) {
        continue;
      }
      if (opening.attributes.length !== 1) {
        continue;
      }
      const attribute = opening.attributes[0];
      if (
        attribute.name?.name !== "block" ||
        attribute.value?.type !== "StringLiteral"
      ) {
        continue;
      }
      // JSX character references must be decoded exactly once before JSON.
      const raw = node.value.slice(
        attribute.value.start + 1,
        attribute.value.end - 1,
      );
      const fragment = JSDOM.fragment(
        `<textarea>${raw.replaceAll("<", "&lt;")}</textarea>`,
      );
      const value = JSON.parse(fragment.firstChild.value);
      const json = JSON.stringify(value, null, 2)
        .replaceAll("&", "&amp;")
        .replaceAll("'", "&#39;");
      replacements.push({
        start: node.position.start.offset + attribute.value.start,
        end: node.position.start.offset + attribute.value.end,
        value: `'${json}'`,
      });
    }
    let result = source;
    for (const replacement of replacements.reverse()) {
      result =
        result.slice(0, replacement.start) +
        replacement.value +
        result.slice(replacement.end);
    }
    const options = await resolveConfig(path);
    return await format(result, { ...options, filepath: path, parser: "mdx" });
  } catch (error) {
    throw new Error(`${path}: ${error.message}`, { cause: error });
  }
}
