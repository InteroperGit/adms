// Browser contracts for accessible inquiry validation and correction.
import { type Page } from "@playwright/test";
import { expect, test } from "@tests/e2e/fixtures";
import { fillInquiry, setMainInquiryEnabled } from "@tests/e2e/support/inquiry";

async function setupInquiry(page: Page): Promise<Array<unknown>> {
  const requests: Array<unknown> = [];
  await page.route("**/__fixture/inquiry", async (route) => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({
      status: 200,
      json: { accepted: true, receiptId: "validation-receipt" },
    });
  });
  await setMainInquiryEnabled(page, true);
  return requests;
}

test("empty inquiry focuses the description without sending", async ({
  page,
}) => {
  const requests = await setupInquiry(page);
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  const message = form.locator('[name="message"]');
  const error = form.locator("#inquiry-message-error");

  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_INVALID");
  await expect(message).toBeFocused();
  await expect(message).toHaveAttribute("aria-invalid", "true");
  await expect(message).toHaveAttribute(
    "aria-describedby",
    /inquiry-message-error/,
  );
  await expect(error).toBeVisible();
  await expect(error).toHaveText("TEST_REQUIRED");
  expect(requests).toHaveLength(0);
});

test("advertising types count against the description limit", async ({
  page,
}) => {
  const requests = await setupInquiry(page);
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  const message = form.locator('[name="message"]');
  const limit = Number(await message.getAttribute("maxlength"));
  const description = "x".repeat(limit);
  await fillInquiry(page, { message: description });
  const option = form.locator('[data-inquiry-type][value="sign"]');
  await option.focus();
  await option.press("Space");
  await form.locator('[type="submit"]').click();
  await expect(message).toBeFocused();
  await expect(message).toHaveValue(description);
  await expect(option).toBeChecked();
  await expect(form.locator("#inquiry-message-error")).toBeVisible();
  expect(requests).toHaveLength(0);
  await option.focus();
  await option.press("Space");
  await expect(form.locator("#inquiry-message-error")).toBeHidden();
});

test("invalid email blocks a partially completed inquiry", async ({ page }) => {
  const requests = await setupInquiry(page);
  await page.goto("/");
  await fillInquiry(page, { email: "wrong" });
  const form = page.locator("#order-inquiry form");
  const email = form.locator('[name="email"]');

  await form.locator('[type="submit"]').click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(form.locator("#inquiry-email-error")).toBeVisible();
  await expect(form.locator("#inquiry-email-error")).toHaveText(
    "test@example.com",
  );
  expect(requests).toHaveLength(0);
});

test("missing consent blocks otherwise valid inquiry fields", async ({
  page,
}) => {
  const requests = await setupInquiry(page);
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  await form.locator('[name="name"]').fill("Synthetic visitor");
  await form.locator('[name="email"]').fill("visitor@example.test");
  await form.locator('[name="message"]').fill("Synthetic inquiry");
  const consent = form.locator('[name="consent"]');

  await form.locator('[type="submit"]').click();
  await expect(consent).toBeFocused();
  await expect(consent).toHaveAttribute("aria-invalid", "true");
  await expect(form.locator("#inquiry-consent-error")).toBeVisible();
  await expect(form.locator("#inquiry-consent-error")).toHaveText(
    "TEST_REQUIRED",
  );
  expect(requests).toHaveLength(0);
});

test("corrected email clears its error before one successful request", async ({
  page,
}) => {
  const requests = await setupInquiry(page);
  await page.goto("/");
  const form = page.locator("#order-inquiry form");
  await form.locator('[name="name"]').fill("Synthetic visitor");
  const email = form.locator('[name="email"]');
  await email.fill("wrong");
  await form.locator('[name="message"]').fill("Synthetic inquiry");
  await form.locator('[name="consent"]').check();
  await form.locator('[type="submit"]').click();
  await expect(email).toHaveAttribute("aria-invalid", "true");

  await email.fill("visitor@example.test");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await expect(form.locator("#inquiry-email-error")).toBeHidden();
  await form.locator('[type="submit"]').click();

  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({
    captchaToken: "synthetic-yandex-token-1",
  });
});
