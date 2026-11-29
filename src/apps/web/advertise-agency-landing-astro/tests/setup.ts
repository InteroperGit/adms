import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { resetBrowserState } from "./helpers/browser";

// Tests default to production; mode-specific scenarios override this explicitly.
process.env.SITE_MODE = "production";

afterEach(() => {
  resetBrowserState();
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
