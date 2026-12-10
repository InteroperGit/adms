// Browser contracts for inquiry delivery failure, retry and fallback.
import { expect, test } from "@tests/e2e/fixtures";
import { fillInquiry, setMainInquiryEnabled } from "@tests/e2e/support/inquiry";

type FailureResponse =
  | { name: string; json: Record<string, unknown> }
  | { name: string; body: string };

const failureResponses: FailureResponse[] = [
  { name: "accepted false", json: { accepted: false } },
  { name: "missing receipt", json: { accepted: true } },
  { name: "empty receipt", json: { accepted: true, receiptId: "" } },
  { name: "invalid JSON", body: "{invalid-json" },
];

test("inquiry retries errors and resets after receipt", async ({ page }) => {
  const requests: Record<string, string>[] = [];
  let accepted = false;
  await page.route("**/__fixture/inquiry", async (route) => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({
      status: accepted ? 200 : 503,
      json: accepted
        ? { accepted: true, receiptId: "fixture-receipt" }
        : { accepted: false },
    });
  });
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  await fillInquiry(page);
  const sign = form.locator('[data-inquiry-type][value="sign"]');
  const neon = form.locator('[data-inquiry-type][value="neon"]');
  await neon.focus();
  await neon.press("Space");
  await sign.focus();
  await sign.press("Space");
  const submit = form.locator('[type="submit"]');
  await submit.click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
  await expect(form.locator('[role="status"]')).toBeFocused();
  await expect(form.locator('[name="name"]')).toHaveValue("Synthetic visitor");
  await expect(sign).toBeChecked();
  await expect(neon).toBeChecked();
  accepted = true;
  await submit.click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  await expect(form.locator('[role="status"]')).toBeFocused();
  await expect(form.locator('[name="name"]')).toHaveValue("");
  await expect(sign).not.toBeChecked();
  await expect(neon).not.toBeChecked();
  await expect.poll(() => requests.length).toBe(2);
  expect(requests[0].message).toBe(
    "Вид рекламы: Вывеска, Неон\nSynthetic inquiry",
  );
  expect(requests[1].message).toBe(requests[0].message);
  expect(requests[0].requestId).toBe(requests[1].requestId);
});

test("unavailable delivery stays disabled and explains fallback", async ({
  page,
}) => {
  await setMainInquiryEnabled(page, false);
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  await expect(form.locator('[type="submit"]')).toBeDisabled();
  await form.evaluate((node) => (node as HTMLFormElement).requestSubmit());
  await expect(form.locator('[role="status"]')).toHaveText("TEST_UNAVAILABLE");
});

test("pending delivery blocks duplicate submission until release", async ({
  page,
}) => {
  // Keep this pending-state contract independent of the real delivery timeout.
  await page.clock.install({ time: new Date("2026-10-20T00:00:00Z") });
  const requests: Record<string, string>[] = [];
  let release: (() => void) | undefined;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/__fixture/inquiry", async (route) => {
    requests.push(route.request().postDataJSON());
    await held;
    await route.fulfill({
      status: 200,
      json: { accepted: true, receiptId: "held-receipt" },
    });
  });

  try {
    await page.goto("/");
    await fillInquiry(page);
    const form = page.locator("#order-inquiry form");
    const fields = form.locator("fieldset").first();
    const submit = form.locator('[type="submit"]');
    await page.clock.pauseAt(new Date("2026-10-20T01:00:00Z"));
    // Native activation avoids animation waits while the clock is paused.
    await submit.evaluate((node: HTMLButtonElement) => node.click());
    expect(await form.locator('[role="status"]').textContent()).toBe(
      "TEST_SENDING",
    );
    expect(
      await form.evaluate((node) => ({
        fieldsDisabled: node.querySelector("fieldset")?.disabled,
        submitDisabled:
          node.querySelector<HTMLButtonElement>('[type="submit"]')?.disabled,
        busy: node.getAttribute("aria-busy"),
      })),
    ).toEqual({
      fieldsDisabled: true,
      submitDisabled: true,
      busy: "true",
    });
    await expect.poll(() => requests.length, { timeout: 500 }).toBe(1);
    await form.evaluate((node) => (node as HTMLFormElement).requestSubmit());
    await expect.poll(() => requests.length, { timeout: 500 }).toBe(1);
    release?.();
    await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
    await expect(fields).toBeEnabled();
    await expect(submit).toBeEnabled();
    await expect(form).not.toHaveAttribute("aria-busy");
    await expect(form.locator('[name="name"]')).toHaveValue("");
  } finally {
    release?.();
  }
});

for (const response of failureResponses) {
  test(`delivery rejects ${response.name} and permits retry`, async ({
    page,
  }) => {
    const requests: Record<string, string>[] = [];
    await page.route("**/__fixture/inquiry", async (route) => {
      requests.push(route.request().postDataJSON());
      if ("body" in response) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: response.body,
        });
        return;
      }
      await route.fulfill({ status: 200, json: response.json });
    });

    await page.goto("/");
    await fillInquiry(page);
    const form = page.locator("#order-inquiry form");
    const submit = form.locator('[type="submit"]');
    await submit.click();
    await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
    await expect(form.locator('[role="status"]')).toBeFocused();
    await expect(form.locator('[name="message"]')).toHaveValue(
      "Synthetic inquiry",
    );

    await submit.click();
    await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
    await expect.poll(() => requests.length).toBe(2);
    expect(requests[0].requestId).toBe(requests[1].requestId);

    await form.locator('[name="message"]').fill("Changed inquiry");
    await submit.click();
    await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
    await expect.poll(() => requests.length).toBe(3);
    expect(requests[2].requestId).not.toBe(requests[0].requestId);
  });
}

test("successful delivery assigns a new ID to a new inquiry", async ({
  page,
}) => {
  const requests: Record<string, string>[] = [];
  await page.route("**/__fixture/inquiry", async (route) => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({
      status: 200,
      json: { accepted: true, receiptId: "success-receipt" },
    });
  });

  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  await fillInquiry(page);
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  await expect(form.locator('[role="status"]')).toBeFocused();
  await fillInquiry(page, { message: "Second inquiry" });
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  await expect(form.locator('[role="status"]')).toBeFocused();
  expect(requests).toHaveLength(2);
  expect(requests[0].message).toBe("Synthetic inquiry");
  expect(requests[0].requestId).not.toBe(requests[1].requestId);
});

test("aborted delivery reports failure and preserves the inquiry", async ({
  page,
}) => {
  await page.route("**/__fixture/inquiry", (route) => route.abort());
  await page.goto("/");
  await fillInquiry(page);
  const form = page.locator("#order-inquiry form");
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
  await expect(form.locator('[role="status"]')).toBeFocused();
  await expect(form.locator('[name="message"]')).toHaveValue(
    "Synthetic inquiry",
  );
});

test("timed out delivery reports failure before releasing the route", async ({
  page,
}) => {
  let release: (() => void) | undefined;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/__fixture/inquiry", async (route) => {
    await held;
    try {
      await route.fulfill({
        status: 200,
        json: { accepted: true, receiptId: "late-receipt" },
      });
    } catch {
      // The browser has already aborted this route after the timeout.
    }
  });

  try {
    await page.goto("/");
    await fillInquiry(page);
    const form = page.locator("#order-inquiry form");
    await form.locator('[type="submit"]').click();
    await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE", {
      timeout: 1500,
    });
    await expect(form.locator('[role="status"]')).toBeFocused();
    await expect(form.locator('[name="name"]')).toHaveValue(
      "Synthetic visitor",
    );
  } finally {
    release?.();
  }
});
