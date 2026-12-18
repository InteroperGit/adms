// @vitest-environment node
// The lettering form exposes shared contact fields and its service payload.
import { expect, it } from "vitest";
import LedLettersForm from "@/components/forms/led-letters/LedLettersForm.astro";
import { render } from "@tests/helpers/render";

it("renders the lettering form with shared contact controls", async () => {
  const body = await render(LedLettersForm, {
    projectId: "synthetic-project-42",
  });
  expect(body.querySelector("form[data-led-letters]")).toBeInTheDocument();
  expect(body.querySelector('input[name="name"]')).toBeRequired();
  expect(body.querySelector('button[type="submit"]')).toHaveClass(
    "site-button--cta",
  );
  expect(body.querySelector('input[name="phone"]')).toBeInTheDocument();
  expect(body.querySelector('input[name="projectId"]')).toHaveValue(
    "synthetic-project-42",
  );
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
  expect(details.querySelector("summary")).toBeInTheDocument();
  const names = (root: ParentNode) =>
    Array.from(
      root.querySelectorAll<HTMLInputElement>("input, textarea, select"),
      (field) => field.name,
    );
  expect(names(form).filter((name) => !names(details).includes(name))).toEqual([
    "name",
    "email",
    "phone",
    "consent",
  ]);
  expect(form.querySelector("textarea[name=message]")).toBeNull();
  expect(form.querySelector('[for="led-letters-message"]')).toBeNull();
  expect(Array.from(details.querySelectorAll("fieldset"), names)).toEqual([
    ["signText", "widthCm", "letterHeightCm", "lighting", "fileLink"],
    ["address", "facade", "installation", "power", "deadline", "budget"],
    ["contactMethod", "company"],
  ]);
  expect(details.querySelector('[name="contactMethod"]')).toHaveValue("phone");

  expect(form.querySelector('input[name="name"]')).toBeRequired();
  expect(form.querySelector('input[name="phone"]')).not.toBeRequired();
  expect(form.querySelector('input[name="consent"]')).toBeRequired();
  expect(form.querySelector("[data-smartcaptcha]")).toBeInTheDocument();
  expect(form.querySelector("[data-smartcaptcha]")).toHaveAttribute("hidden");
  expect(form.querySelector('input[name="email"]')).not.toBeRequired();
  expect(form.querySelectorAll("[data-requirement]")).toHaveLength(3);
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
