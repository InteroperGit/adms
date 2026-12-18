// Article reveal preserves readable content and runs once on scroll.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";
import { viewportHeights, viewportWidths } from "./viewportSizes";

const projectPath = "/projects/synthetic-project-2/";
const projectBlock = "#fixture-copy";
const pendingBlocks = '.content-block[data-reveal-state="pending"]';
const shortViewport = {
  width: viewportWidths.tablet,
  height: viewportHeights.veryShort,
};

const articles = [
  { path: projectPath, block: projectBlock, text: "Synthetic copy" },
  {
    path: "/services/svetovye-bukvy/",
    block: "#e2e-service-copy",
    text: "Synthetic E2E service",
  },
];

async function overrideEffect(
  page: Page,
  path: string,
  effect: "fade" | "off",
) {
  await page.route(path, async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replaceAll(
      'data-article-reveal="slide-up"',
      `data-article-reveal="${effect}"`,
    );
    await route.fulfill({ response, body });
  });
}

for (const { path, block, text } of articles) {
  test.describe(path, () => {
    test.describe("without JavaScript", () => {
      test.use({ javaScriptEnabled: false });

      test("shows the article copy", async ({ page }) => {
        await page.goto(path);
        const copy = page.locator(block);
        await expect(copy.getByText(text, { exact: true })).toBeVisible();
        await expect(copy).toHaveCSS("opacity", "1");
        await expect(page.locator(pendingBlocks)).toHaveCount(0);
      });
    });

    for (const fallback of ["missing observer", "reduced motion", "off"]) {
      test(`shows the article copy with ${fallback}`, async ({ page }) => {
        if (fallback === "missing observer") {
          await page.addInitScript(() => {
            Object.defineProperty(window, "IntersectionObserver", {
              value: undefined,
            });
          });
        }
        if (fallback === "reduced motion") {
          await page.emulateMedia({ reducedMotion: "reduce" });
        }
        if (fallback === "off") {
          await overrideEffect(page, path, "off");
        }

        await page.goto(path);
        const copy = page.locator(block);
        await expect(copy.getByText(text, { exact: true })).toBeVisible();
        await expect(copy).toHaveCSS("opacity", "1");
        await expect(page.locator(pendingBlocks)).toHaveCount(0);
      });
    }

    test("shows initial text before scrolling", async ({ page }) => {
      await page.setViewportSize({
        width: viewportWidths.desktop,
        height: viewportHeights.desktop,
      });
      await page.goto(path);
      const initialText =
        path === projectPath
          ? page.getByRole("heading", { name: "Fixture overview" })
          : page.locator(block).getByText(text, { exact: true });
      await expect(initialText).toBeInViewport();
      const initialBlock = page.locator(".content-block").filter({
        has:
          path === projectPath
            ? initialText
            : page.getByText(text, { exact: true }),
      });
      await expect(initialBlock).toHaveCSS("opacity", "1");
      await expect(initialBlock).not.toHaveAttribute("data-reveal-state");
    });
  });
}

for (const effect of ["fade", "slide-up"] as const) {
  test(`project blocks reveal once with ${effect}`, async ({ page }) => {
    await page.setViewportSize(shortViewport);
    if (effect === "fade") {
      await overrideEffect(page, projectPath, effect);
    }
    await page.goto(projectPath);

    const block = page.locator(projectBlock);
    await expect(page.locator(".content-blocks")).toHaveAttribute(
      "data-article-reveal",
      effect,
    );
    await expect(block).not.toBeInViewport();
    await expect(block).toHaveAttribute("data-reveal-state", "pending");
    await expect(block).toHaveCSS("opacity", "0");
    if (effect === "slide-up") {
      await expect(block).not.toHaveCSS("transform", "none");
    } else {
      await expect(block).toHaveCSS("transform", "none");
    }

    const transitions = await block.evaluateHandle((node) => {
      const runs: string[] = [];
      node.addEventListener("transitionrun", (event) => {
        if (
          event instanceof TransitionEvent &&
          event.target === node &&
          event.propertyName === "opacity"
        ) {
          runs.push(event.propertyName);
        }
      });
      return runs;
    });

    await block.scrollIntoViewIfNeeded();
    await expect(block).toBeInViewport();
    await expect(block).toHaveCSS("transition-delay", "0.125s");
    await expect(block).toHaveCSS("opacity", "1");
    await expect(block).toHaveCSS("transform", "none");
    expect(await transitions.jsonValue()).toEqual(["opacity"]);

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(block).not.toBeInViewport();
    await expect(block).toHaveCSS("opacity", "1");
    await block.scrollIntoViewIfNeeded();
    await expect(block).toBeInViewport();
    await expect(block).toHaveCSS("opacity", "1");
    await expect(block).toHaveCSS("transform", "none");
    expect(await transitions.jsonValue()).toEqual(["opacity"]);
  });
}

test("direct fragment entry displays its target immediately", async ({
  page,
}) => {
  await page.goto(`${projectPath}#fixture-details`);
  await expect(page).toHaveURL(/#fixture-details$/);
  const heading = page.getByRole("heading", { name: "Fixture details" });
  const block = page.locator(".content-block").filter({ has: heading });
  await expect(heading).toBeInViewport();
  await expect(block).not.toHaveAttribute("data-reveal-state");
  await expect(block).toHaveCSS("opacity", "1");
  await expect(block).toHaveCSS("transition-duration", "0s");
});

test("Tab displays a pending block immediately", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize(shortViewport);
  await page.goto(projectPath);
  const lastTocLink = page.getByRole("link", { name: "Fixture details" });
  await lastTocLink.evaluate((link: HTMLElement) =>
    link.focus({ preventScroll: true }),
  );
  await expect(lastTocLink).toBeFocused();
  const block = page.locator(projectBlock);
  if (browserName === "webkit") {
    await block.evaluate((element) => {
      const button = document.createElement("button");
      button.textContent = "Focus reveal fixture";
      element.prepend(button);
    });
  }
  await expect(block).toHaveAttribute("data-reveal-state", "pending");
  await expect(block).toHaveCSS("opacity", "0");

  await page.keyboard.press("Tab");

  const target =
    browserName === "webkit"
      ? block.getByRole("button", { name: "Focus reveal fixture" })
      : block.getByRole("link");
  await expect(target).toBeFocused();
  await expect(block).not.toHaveAttribute("data-reveal-state");
  await expect(block).toHaveCSS("opacity", "1");
  await expect(block).toHaveCSS("transition-duration", "0s");
});

test("enabling reduced motion reveals blocks without scrolling", async ({
  page,
}) => {
  await page.setViewportSize(shortViewport);
  await page.goto(projectPath);
  const block = page.locator(projectBlock);
  await expect(block).toHaveAttribute("data-reveal-state", "pending");
  await expect(block).toHaveCSS("opacity", "0");

  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect(page).toHaveURL(/\/projects\/synthetic-project-2\/$/);
  await expect(block).not.toBeInViewport();
  await expect(page.locator(pendingBlocks)).toHaveCount(0);
  await expect(block).toHaveCSS("opacity", "1");
});

test.describe("history restoration", () => {
  test("makes pending content readable after going back", async ({
    page,
  }, testInfo) => {
    await page.setViewportSize(shortViewport);
    await page.addInitScript(() => {
      window.addEventListener("pageshow", ({ persisted }) => {
        document.documentElement.dataset.pageshowPersisted = String(persisted);
      });
    });
    await page.goto(projectPath);
    const block = page.locator(projectBlock);
    await expect(block).toHaveAttribute("data-reveal-state", "pending");
    await page.goto("/projects/");
    await page.goBack();

    await expect(page).toHaveURL(/\/projects\/synthetic-project-2\/$/);
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-pageshow-persisted", /true|false/);
    const persisted = await root.getAttribute("data-pageshow-persisted");
    testInfo.annotations.push({
      type: "pageshow.persisted",
      description: persisted ?? "missing",
    });
    if (persisted === "true") {
      await expect(block).toHaveCSS("opacity", "1");
      await expect(block).not.toHaveAttribute("data-reveal-state");
    }
    await block.scrollIntoViewIfNeeded();
    await expect(block.getByText("Synthetic copy")).toBeInViewport();
    await expect(block).toHaveCSS("opacity", "1");
  });
});
