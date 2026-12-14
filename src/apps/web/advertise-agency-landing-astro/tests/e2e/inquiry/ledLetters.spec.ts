// Exercise the published fixture's lettering form on its service route.
import { type Locator, type Page } from "@playwright/test";
import { expect, test } from "@tests/e2e/fixtures";

type InquiryPayload = Record<string, unknown>;

async function captureInquiry(
  page: Page,
  status = 200,
): Promise<InquiryPayload[]> {
  const requests: InquiryPayload[] = [];
  await page.route("http://127.0.0.1:4327/__fixture/inquiry", async (route) => {
    requests.push(route.request().postDataJSON() as InquiryPayload);
    await route.fulfill({
      status,
      json:
        status === 200
          ? { accepted: true, receiptId: "led-letters-receipt" }
          : { accepted: false },
    });
  });
  return requests;
}

async function openForm(page: Page) {
  await page.goto("/services/svetovye-bukvy/");
  const form = page.locator("form[data-led-letters]");
  await expect(form).toBeVisible();
  return form;
}

async function fillContact(form: Locator) {
  await form.locator('[name="name"]').fill("Synthetic visitor");
  await form.locator('[name="phone"]').fill("+79990000000");
  await form.locator('[name="consent"]').check();
}

async function errorForField(form: Locator, fieldName: string) {
  const field = form.locator(`[name="${fieldName}"]`);
  const descriptionIds = (await field.getAttribute("aria-describedby"))
    ?.split(/\s+/)
    .filter(Boolean);
  const errorId = descriptionIds?.find((id) => id.endsWith("-error"));
  expect(errorId).toBeTruthy();
  return form.locator(`#${errorId}`);
}

test("service lettering guidance stacks before the form on tablet widths", async ({
  page,
}) => {
  const form = await openForm(page);
  const layout = page.locator(".inquiry-layout");
  const sidebar = layout.locator(".inquiry-sidebar");
  const formSlot = layout.locator(".inquiry-form-slot");
  const viewports = [390, 835, 1023, 1024, 1440];

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    const sidebarBox = await sidebar.boundingBox();
    const formBox = await formSlot.boundingBox();

    expect(sidebarBox).not.toBeNull();
    expect(formBox).not.toBeNull();
    expect(await form.isVisible()).toBe(true);

    if (width < 1024) {
      expect(sidebarBox!.y + sidebarBox!.height).toBeLessThanOrEqual(
        formBox!.y,
      );
    } else {
      expect(sidebarBox!.x + sidebarBox!.width).toBeLessThanOrEqual(formBox!.x);
    }
  }
});

test("phone contact needs only name, phone and consent", async ({ page }) => {
  const requests = await captureInquiry(page);
  const form = await openForm(page);
  await expect(form.locator("details")).not.toHaveAttribute("open");
  await fillContact(form);
  await form.locator('[type="submit"]').click();

  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({
    captchaToken: "synthetic-yandex-token-1",
    name: "Synthetic visitor",
    phone: "+79990000000",
    consent: "on",
    contactMethod: "phone",
    email: "",
    serviceId: "svetovye-bukvy",
  });
  expect(requests[0]).not.toHaveProperty("projectId");
});

test("phone request resets after receipt", async ({ page }) => {
  const requests = await captureInquiry(page);
  const form = await openForm(page);
  await fillContact(form);
  await form.locator("summary").click();
  await form.locator('[name="signText"]').fill("Синтетическая вывеска");
  await form.locator('[name="widthCm"]').fill("120");
  await form.locator('[name="lighting"]').selectOption("halo");

  const email = form.locator('[name="email"]');
  const contactMethod = form.locator('[name="contactMethod"]');
  await expect(contactMethod).toHaveValue("phone");
  await expect(email).toHaveJSProperty("required", false);
  await expect(form.locator('[name="projectId"]')).toHaveCount(0);
  await form.locator("summary").click();
  await form.locator('[type="submit"]').click();

  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({
    serviceId: "svetovye-bukvy",
    contactMethod: "phone",
    name: "Synthetic visitor",
    phone: "+79990000000",
    signText: "Синтетическая вывеска",
    widthCm: "120",
    lighting: "halo",
  });
  expect(requests[0]).not.toHaveProperty("projectId");
  await expect(form.locator('[name="name"]')).toHaveValue("");
  await expect(form.locator('[name="phone"]')).toHaveValue("");
  await expect(form.locator('[name="signText"]')).toHaveValue("");
  await expect(form.locator('[name="widthCm"]')).toHaveValue("");
  await expect(form.locator('[name="lighting"]')).toHaveValue("advice");
  await expect(form.locator('[name="consent"]')).not.toBeChecked();
  await expect(form.locator("details")).not.toHaveAttribute("open");
  await expect(contactMethod).toHaveValue("phone");
  await expect(email).toHaveJSProperty("required", false);
});

test("email is optional with phone and validates when filled", async ({
  page,
}) => {
  const requests = await captureInquiry(page);
  const form = await openForm(page);
  const emailError = await errorForField(form, "email");
  await form.locator('[name="name"]').fill("Synthetic visitor");
  await form.locator('[name="consent"]').check();
  await form.locator("summary").click();
  const email = form.locator('[name="email"]');
  await form.locator('[name="contactMethod"]').selectOption("email");
  await expect(email).toHaveJSProperty("required", false);
  await form.locator('[name="phone"]').fill("");
  await form.locator('[type="submit"]').click();

  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(form.locator("[data-contact-error]")).toBeVisible();
  expect(requests).toHaveLength(0);

  await email.fill("invalid");
  await form.locator('[type="submit"]').click();
  await expect(emailError).toBeVisible();
  expect(requests).toHaveLength(0);

  await email.fill("visitor@example.test");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await expect(emailError).toBeHidden();
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({
    serviceId: "svetovye-bukvy",
    contactMethod: "email",
    email: "visitor@example.test",
    phone: "",
  });
  expect(requests[0]).not.toHaveProperty("projectId");
  await expect(form.locator('[name="contactMethod"]')).toHaveValue("phone");
  await expect(email).toHaveValue("");
  await expect(email).toHaveJSProperty("required", false);
  await expect(form.locator('[name="name"]')).toHaveValue("");
  await expect(form.locator('[name="phone"]')).toHaveValue("");
  await expect(form.locator('[name="consent"]')).not.toBeChecked();
});

test("invalid phone and zero width are shown and can be corrected", async ({
  page,
}) => {
  const requests = await captureInquiry(page);
  const form = await openForm(page);
  const phoneError = await errorForField(form, "phone");
  const widthError = await errorForField(form, "widthCm");
  await form.locator('[name="name"]').fill("Synthetic visitor");
  await form.locator('[name="phone"]').fill("not a phone");
  await form.locator("summary").click();
  await form.locator('[name="widthCm"]').fill("0");
  await form.locator("summary").click();
  await form.locator('[name="consent"]').check();
  await form.locator('[type="submit"]').click();

  await expect(phoneError).toBeVisible();
  await expect(widthError).toBeVisible();
  await expect(form.locator('[name="phone"]')).toBeFocused();
  expect(requests).toHaveLength(0);

  await form.locator('[name="phone"]').fill("+79990000000");
  await form.locator("summary").click();
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[name="widthCm"]')).toBeFocused();
  await form.locator('[name="widthCm"]').fill("85");
  await expect(phoneError).toBeHidden();
  await expect(widthError).toBeHidden();
  await form.locator('[type="submit"]').click();

  await expect(form.locator('[role="status"]')).toHaveText("TEST_SUCCESS");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({
    phone: "+79990000000",
    widthCm: "85",
  });
});

test("a rejected request keeps the entered lettering details", async ({
  page,
}) => {
  const requests = await captureInquiry(page, 503);
  const form = await openForm(page);
  await fillContact(form);
  await form.locator("summary").click();
  await form.locator('[name="contactMethod"]').selectOption("email");
  await form.locator('[name="email"]').fill("visitor@example.test");
  await form.locator('[name="signText"]').fill("Synthetic sign");
  await form.locator('[name="widthCm"]').fill("90");
  await form.locator('[name="lighting"]').selectOption("halo");
  await form.locator('[type="submit"]').click();

  await expect(form.locator('[role="status"]')).toHaveText("TEST_FAILURE");
  expect(requests).toHaveLength(1);
  await expect(form.locator('[name="name"]')).toHaveValue("Synthetic visitor");
  await expect(form.locator('[name="phone"]')).toHaveValue("+79990000000");
  await expect(form.locator('[name="signText"]')).toHaveValue("Synthetic sign");
  await expect(form.locator('[name="widthCm"]')).toHaveValue("90");
  await expect(form.locator('[name="lighting"]')).toHaveValue("halo");
  await expect(form.locator('[name="contactMethod"]')).toHaveValue("email");
  await expect(form.locator('[name="email"]')).toHaveValue(
    "visitor@example.test",
  );
  await expect(form.locator('[name="email"]')).toHaveJSProperty(
    "required",
    false,
  );
  await expect(form.locator('[name="consent"]')).toBeChecked();
  await expect(form.locator('[type="submit"]')).toBeEnabled();
});
