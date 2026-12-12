// @vitest-environment node
// The lettering form exposes required contact fields and its service payload.
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import LedLettersForm from "@/components/forms/led-letters/LedLettersForm.astro";
import { render } from "@tests/helpers/render";

it("renders the lettering form with required contact controls", async () => {
  const body = await render(LedLettersForm, { projectId: 42 });
  expect(body.querySelector("form[data-led-letters]")).toBeInTheDocument();
  expect(body.querySelector('input[name="name"]')).toBeRequired();
  expect(body.querySelector('button[type="submit"]')).toHaveClass(
    "site-button--cta",
  );
  expect(body.querySelector('input[name="phone"]')).toBeRequired();
  expect(body.querySelector('input[name="projectId"]')).toHaveValue("42");
});

it("uses the default service with accessible field groups", async () => {
  const body = await render(LedLettersForm, {});
  const form = body.querySelector<HTMLFormElement>("form[data-led-letters]")!;
  expect(form).toHaveAttribute("method", "post");
  expect(form).toHaveAttribute("data-enabled");
  expect(form).toHaveAttribute("data-endpoint");
  expect(form).toHaveAttribute("data-timeout");
  expect(JSON.parse(form.dataset.feedback ?? "{}").unavailable).toBe(
    "TEST_UNAVAILABLE",
  );
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    "TEST_UNAVAILABLE",
  );
  expect(form.querySelector('input[name="serviceId"]')).toBeNull();
  expect(form.querySelector('input[name="projectId"]')).toBeNull();
  expect(body.querySelector(".form-intro")).toBeNull();
  expect(body.querySelector(".letter-order > h2")).toBeNull();
  const details = form.querySelector("details")!;
  expect(details).not.toHaveAttribute("open");
  expect(details.querySelector("summary")).toHaveTextContent(
    "Указать параметры вывески",
  );
  const names = (root: ParentNode) =>
    Array.from(
      root.querySelectorAll<HTMLInputElement>("input, textarea, select"),
      (field) => field.name,
    );
  expect(names(form).filter((name) => !names(details).includes(name))).toEqual([
    "name",
    "phone",
    "message",
    "consent",
  ]);
  expect(
    getByRole(form, "textbox", { name: /Что нужно сделать/ }),
  ).toHaveAttribute("rows", "3");
  expect(Array.from(details.querySelectorAll("fieldset"), names)).toEqual([
    ["signText", "widthCm", "letterHeightCm", "lighting", "fileLink"],
    ["address", "facade", "installation", "power", "deadline", "budget"],
    ["contactMethod", "email", "company"],
  ]);
  expect(details.querySelector('[name="contactMethod"]')).toHaveValue("phone");
  expect(
    form.querySelector('[aria-label="Проверка защиты формы"]'),
  ).toHaveAttribute("hidden");
  expect(form.querySelector('input[name="name"]')).toBeRequired();
  expect(form.querySelector('input[name="phone"]')).toBeRequired();
  expect(form.querySelector('input[name="consent"]')).toBeRequired();
  expect(form.querySelector("[data-smartcaptcha]")).toBeInTheDocument();
  expect(form.querySelector("[data-smartcaptcha]")).toHaveAttribute("hidden");
  expect(form.querySelector('input[name="email"]')).not.toBeRequired();
  expect(form.textContent).toContain("необязательно");
  expect(form.querySelectorAll(".required-marker")).toHaveLength(2);
});

it("keeps submit disabled until client initialization", async () => {
  const body = await render(LedLettersForm, { serviceId: "custom-service" });
  const form = body.querySelector("form[data-led-letters]")!;
  expect(form.querySelector('input[name="serviceId"]')).toHaveValue(
    "custom-service",
  );
  expect(form.querySelector('button[type="submit"]')).toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveAttribute(
    "aria-live",
    "polite",
  );
  expect(form.querySelector('a[href="/privacy-policy"]')).toBeInTheDocument();
});
