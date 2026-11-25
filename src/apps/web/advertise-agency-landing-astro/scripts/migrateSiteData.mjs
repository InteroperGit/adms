import { cp, mkdir, rename, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(process.cwd());
const targetRoots = [
  join(root, "data/content/data/site"),
  join(root, "data/templates/site"),
  join(root, "tests/fixtures/content/site"),
];
const moves = [
  ["lists/projects.json", "data/projects.json"],
  ["lists/projectCategories.json", "data/projectCategories.json"],
  ["lists/reviews.json", "data/reviews.json"],
  ["sections/aboutCarousel.json", "content/aboutMedia.json"],
  ["sections/introduction.json", "content/introduction.json"],
  ["sections/businessSolutions.json", "content/businessSolutions.json"],
  ["sections/faq.json", "content/faq.json"],
  ["sections/orderingProcess.json", "content/orderingProcess.json"],
  ["sections/pricing.json", "content/pricing.json"],
  [
    "sections/productionAndGuarantees.json",
    "content/productionAndGuarantees.json",
  ],
  ["sections/offers.json", "content/offers.json"],
  ["sections/actionRail.json", "settings/actionRail.json"],
  ["pages/projects.json", "content/projectCatalog.json"],
  ["pages/legal/privacyPolicy.json", "content/legal/privacyPolicy.json"],
  ["pages/legal/termsOfUse.json", "content/legal/termsOfUse.json"],
];
const apply = process.argv.includes("--apply");
const backup = join(root, "output", "task-264", "backup");
const plan = [];
for (const targetRoot of targetRoots) {
  for (const [source, destination] of moves) {
    const from = join(targetRoot, source);
    const to = join(targetRoot, destination);
    if (!existsSync(from)) {
      continue;
    }
    if (existsSync(to)) {
      throw new Error(`destination exists: ${to}`);
    }
    plan.push({ from, to });
  }
}
if (!apply) {
  console.log(`Validated ${plan.length} guarded moves; no files changed.`);
  process.exit(0);
}
await mkdir(backup, { recursive: true });
for (const { from, to } of plan) {
  const relative = from.slice(root.length + 1);
  const backupFile = join(backup, relative);
  await mkdir(dirname(backupFile), { recursive: true });
  await cp(from, backupFile);
  await mkdir(dirname(to), { recursive: true });
  await rename(from, to);
}
await writeFile(join(backup, "manifest.json"), JSON.stringify(plan, null, 2));
console.log(`Applied ${plan.length} guarded moves. Backup: ${backup}`);
