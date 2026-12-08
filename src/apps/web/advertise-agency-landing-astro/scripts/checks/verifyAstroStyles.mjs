// Fail verification when a component can style targets outside its markup.
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "@astrojs/compiler-rs";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

function confinesTarget(selector, scopeAttribute) {
  let eligible = true;
  for (const node of [...selector.nodes].reverse()) {
    if (node.type === "combinator") {
      // A scoped sibling does not contain the target.
      eligible = ["", ">"].includes(node.value.trim());
    } else if (eligible && nodeMatchesScope(node, scopeAttribute)) {
      return true;
    }
  }
  return false;
}

function nodeMatchesScope(node, scopeAttribute) {
  if (node.type === "attribute") {
    return node.attribute === scopeAttribute && !node.operator;
  }
  // Only positive alternatives can require the target to be in scope.
  return (
    node.type === "pseudo" &&
    [":is", ":where"].includes(node.value) &&
    node.nodes.length > 0 &&
    node.nodes.every((branch) => confinesTarget(branch, scopeAttribute))
  );
}

export function unscopedAstroSelectors(filename, source) {
  const { css, scope } = transform(source, {
    filename,
    scopedStyleStrategy: "attribute",
  });
  const violations = [];
  for (const stylesheet of css) {
    postcss.parse(stylesheet, { from: filename }).walkRules((rule) => {
      if (rule.parent.name?.endsWith("keyframes")) {
        return;
      }
      for (const branch of selectorParser().astSync(rule.selector).nodes) {
        if (!confinesTarget(branch, `data-astro-cid-${scope}`)) {
          violations.push(`${filename}: ${branch.toString().trim()}`);
        }
      }
    });
  }
  return violations;
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const violations = readdirSync("src", { recursive: true })
    .filter((entry) => entry.endsWith(".astro"))
    .sort()
    .flatMap((entry) => {
      const filename = join("src", entry);
      return unscopedAstroSelectors(filename, readFileSync(filename, "utf8"));
    });

  if (violations.length > 0) {
    console.error(violations.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Astro component styles are scoped.");
  }
}
