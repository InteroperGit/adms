// Match expectations to the package selected by the application entry point.
import { readFileSync } from "node:fs";
import * as classic from "@tests/e2e/themes/classic/palette";
import * as terra from "@tests/e2e/themes/terra/palette";

const entry = readFileSync("src/styles/global.css", "utf8");
const matches = [
  ...entry.matchAll(
    /@import\s+["']\.\/themes\/(classic|terra)\/index\.css["']/g,
  ),
];
if (matches.length !== 1) {
  throw new Error("Expected exactly one supported theme package in global.css");
}
export const activeThemeName = matches[0][1];
export const activePalette = activeThemeName === "classic" ? classic : terra;
