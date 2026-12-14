import orderInquiryFixture from "@site-data/contracts/orderInquiry.json";
// Observable form behavior uses synthetic HTML and an intercepted endpoint.
import { afterEach, expect, it, vi } from "vitest";
import { fireEvent, waitFor } from "@testing-library/dom";
import { initializeOrderForm } from "@/components/forms/order-form/orderForm";

function setup(
  enabled = true,
  lettering = false,
  configure?: (form: HTMLFormElement) => void,
) {
  document.body.innerHTML = `
    <form ${lettering ? "data-led-letters" : "data-inquiry"}
      data-enabled="${enabled}" data-endpoint="/fixture"
      data-timeout="1000">
      <fieldset disabled>
        <input id="name" name="name" required maxlength="5" value="Test">
        <span id="name-error" hidden></span>
        <div data-contact-group="required">
        <input id="email" name="email" type="email" value="a@example.test">
        <span id="email-error" hidden></span>
        ${
          lettering
            ? `<select name="contactMethod">
          <option value="phone">Phone</option>
          <option value="email">Email</option>
        </select><span data-requirement="email"></span>
        <span data-requirement="phone"></span>`
            : ""
        }
        <input id="phone" name="phone" type="tel">
        <span id="phone-error" hidden></span>
        <p id="contacts-error" data-contact-error hidden>Укажите email или телефон</p></div>
        <input id="size" name="size" type="number" min="1">
        <span id="size-error" hidden></span>
        <textarea id="message" name="message" maxlength="20"></textarea>
        <span id="message-error" hidden></span>
        <input id="fileLink" name="fileLink" type="url">
        <span id="fileLink-error" hidden></span>
      </fieldset>
      <input id="consent" name="consent" type="checkbox" required checked>
      <span id="consent-error" hidden></span>
      <button type="submit">Send</button>
      <p role="status"></p>
    </form>`;
  const form = document.querySelector("form")!;
  form.dataset.feedback = JSON.stringify(orderInquiryFixture.feedback);
  configure?.(form);
  initializeOrderForm(form);
  return form;
}

afterEach(() => {
  vi.unstubAllGlobals();
  delete window.smartCaptcha;
  vi.useRealTimers();
  document.body.replaceChildren();
});

it("requires a valid widget token and reuses retry identity", async () => {
  let issueToken: ((token: string) => void) | undefined;
  const api = {
    render: vi.fn((_container, options) => {
      issueToken = options.callback;
      return "inquiry-widget";
    }),
    reset: vi.fn(),
    subscribe: vi.fn(() => vi.fn()),
  };
  window.smartCaptcha = api;
  const form = setup(true, false, (form) => {
    const captcha = document.createElement("div");
    captcha.dataset.smartcaptcha = "";
    captcha.dataset.sitekey = "public-test-key";
    form.append(captcha);
  });
  const fetch = vi.fn().mockResolvedValue({ ok: false });
  vi.stubGlobal("fetch", fetch);
  const requestId = "12345678-1234-4123-8123-123456789abc";
  vi.spyOn(crypto, "randomUUID").mockReturnValue(requestId);
  await waitFor(() => expect(form.querySelector("button")).toBeEnabled());

  fireEvent.submit(form);
  expect(fetch).not.toHaveBeenCalled();
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.captchaRequired,
  );

  issueToken?.("synthetic-token-1");
  fireEvent.submit(form);
  await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
  issueToken?.("synthetic-token-2");
  fireEvent.submit(form);
  await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));

  const first = JSON.parse(fetch.mock.calls[0][1].body);
  const second = JSON.parse(fetch.mock.calls[1][1].body);
  expect(first.captchaToken).toBe("synthetic-token-1");
  expect(second.captchaToken).toBe("synthetic-token-2");
  expect(first.requestId).toBe(requestId);
  expect(second.requestId).toBe(requestId);
  expect(api.reset).toHaveBeenCalledTimes(2);
});

it("keeps submission unavailable when the CAPTCHA site key is missing", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const form = setup(true, false, (form) => {
    const captcha = document.createElement("div");
    captcha.dataset.smartcaptcha = "";
    form.append(captcha);
  });

  expect(form.querySelector("button")).toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.captchaUnavailable,
  );
  fireEvent.submit(form);
  expect(fetch).not.toHaveBeenCalled();
});

it("keeps submission unavailable when the CAPTCHA API fails to load", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const form = setup(true, false, (form) => {
    const captcha = document.createElement("div");
    captcha.dataset.smartcaptcha = "";
    captcha.dataset.sitekey = "public-test-key";
    form.append(captcha);
  });
  const script = document.querySelector<HTMLScriptElement>(
    'script[src*="smartcaptcha.cloud.yandex.ru/captcha.js"]',
  );
  expect(script).not.toBeNull();
  script!.onerror?.(new Event("error"));
  script?.remove();

  await waitFor(() => {
    expect(form.querySelector("button")).toBeDisabled();
    expect(form.querySelector('[role="status"]')).toHaveTextContent(
      orderInquiryFixture.feedback.captchaUnavailable,
    );
  });
  fireEvent.submit(form);
  expect(fetch).not.toHaveBeenCalled();
});

it.each([
  ["name", "", "required"],
  ["name", "Too long", "tooLong"],
  ["email", "invalid", "email"],
  ["phone", "letters", null],
  ["phone", "123", null],
  ["size", "0", null],
  ["consent", "", "required"],
  ["message", "x".repeat(21), "tooLong"],
  ["fileLink", "invalid", null],
])(
  "marks invalid %s, focuses it and clears corrected errors",
  (name, value, message) => {
    const form = setup();
    const input = form.elements.namedItem(name) as HTMLInputElement;
    if (name === "consent") {
      input.checked = false;
    } else {
      input.value = value;
    }
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    fireEvent.submit(form);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveFocus();
    const error = document.getElementById(`${name}-error`)!;
    expect(error.hidden).toBe(false);
    if (message) {
      const feedback = orderInquiryFixture.feedback;
      expect(error.textContent).toBe(
        feedback[message as keyof typeof feedback],
      );
    }
    expect(fetch).not.toHaveBeenCalled();
    input.value =
      name === "fileLink"
        ? "https://example.test/file"
        : name === "email"
          ? "a@example.test"
          : name === "phone"
            ? "1234567"
            : name === "size"
              ? "1"
              : "Test";
    input.checked = true;
    fireEvent.input(input);
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(error.hidden).toBe(true);
  },
);

it("counts selected advertising types in the submitted message limit", () => {
  const form = setup(true, false, (form) => {
    form.dataset.inquiryTypesLabel = "Type";
    const option = document.createElement("input");
    option.type = "checkbox";
    option.dataset.inquiryType = "Sign";
    option.checked = true;
    form.querySelector("fieldset")!.append(option);
  });
  const message = form.elements.namedItem("message") as HTMLTextAreaElement;
  const option = form.querySelector<HTMLInputElement>("[data-inquiry-type]")!;
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  message.value = "x".repeat(20);

  fireEvent.submit(form);

  expect(message).toHaveFocus();
  expect(message).toHaveAttribute("aria-invalid", "true");
  expect(fetch).not.toHaveBeenCalled();
  option.checked = false;
  fireEvent.input(option);
  expect(message).toHaveAttribute("aria-invalid", "false");
});

it("disables unavailable delivery and tolerates incomplete markup", () => {
  expect(() =>
    initializeOrderForm(document.createElement("form")),
  ).not.toThrow();
  const form = setup(false);
  fireEvent.submit(form);
  expect(form.querySelector("button")).toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.unavailable,
  );
});

it("does not add duplicate submit handlers when initialized twice", async () => {
  const api = {
    render: vi.fn(() => "widget-unique"),
    reset: vi.fn(),
    subscribe: vi.fn(() => vi.fn()),
  };
  window.smartCaptcha = api;
  const form = setup(true, false, (form) => {
    const captcha = document.createElement("div");
    captcha.dataset.smartcaptcha = "";
    captcha.dataset.sitekey = "public-test-key";
    form.append(captcha);
  });
  initializeOrderForm(form);
  await waitFor(() => expect(form.querySelector("button")).toBeEnabled());

  const fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ accepted: true, receiptId: "synthetic-receipt" }),
  });
  vi.stubGlobal("fetch", fetch);
  const token = document.querySelector<HTMLInputElement>(
    'input[name="captchaToken"]',
  )!;
  token.value = "synthetic-token";
  fireEvent.submit(form);
  await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
});

it("does not load a challenge or send when delivery is unavailable", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const form = setup(false, false, (form) => {
    const captcha = document.createElement("div");
    captcha.dataset.smartcaptcha = "";
    captcha.dataset.sitekey = "public-test-key";
    form.append(captcha);
  });
  const name = form.elements.namedItem("name") as HTMLInputElement;
  name.value = "Saved";
  fireEvent.submit(form);
  expect(fetch).not.toHaveBeenCalled();
  expect(document.querySelector('script[src*="yandex"]')).toBeNull();
  expect(name).toHaveValue("Saved");
  expect(form.querySelector('[role="status"]')).toHaveFocus();
});

it("keeps shared contact requirements when the preferred channel changes", () => {
  const form = setup(true, true);
  const method = form.elements.namedItem("contactMethod") as HTMLSelectElement;
  const phone = form.elements.namedItem("phone") as HTMLInputElement;
  const email = form.elements.namedItem("email") as HTMLInputElement;

  expect(email.required).toBe(false);
  expect(phone.required).toBe(false);
  method.value = "email";
  fireEvent.change(method);
  expect(email.required).toBe(false);
  expect(phone.required).toBe(false);
  method.value = "phone";
  fireEvent.change(method);
  expect(email.required).toBe(false);
  expect(phone.required).toBe(false);
});

it("prevents duplicate sends and resets after confirmed receipt", async () => {
  const form = setup();
  let resolve!: (value: unknown) => void;
  const fetch = vi.fn(
    () =>
      new Promise((done) => {
        resolve = done;
      }),
  );
  vi.stubGlobal("fetch", fetch);
  fireEvent.submit(form);
  expect(form).toHaveAttribute("aria-busy", "true");
  expect(form.querySelector("fieldset")).toBeDisabled();
  fireEvent.submit(form);
  expect(fetch).toHaveBeenCalledTimes(1);
  resolve({
    ok: true,
    json: async () => ({ accepted: true, receiptId: "r1" }),
  });
  await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.success,
  );
  expect(form.querySelector('[role="status"]')).toHaveFocus();
  expect(form.querySelector("fieldset")).not.toBeDisabled();
});

it.each([
  null,
  {},
  true,
  "accepted",
  [],
  { accepted: false },
  { accepted: "true", receiptId: "r1" },
  { accepted: true },
  { accepted: true, receiptId: "" },
  { accepted: true, receiptId: " \t " },
  { accepted: true, receiptId: 1 },
])("retains input when acceptance is unconfirmed: %j", async (result) => {
  const form = setup();
  const message = form.elements.namedItem("message") as HTMLTextAreaElement;
  message.value = "Keep my draft";
  const reset = vi.spyOn(form, "reset");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => result,
    }),
  );
  fireEvent.submit(form);
  await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
  expect(reset).not.toHaveBeenCalled();
  expect(message.value).toBe("Keep my draft");
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.failure,
  );
});

it.each(["fieldset", "button", '[role="status"]'])(
  "leaves incomplete markup without %s unenhanced",
  (selector) => {
    const form = setup(true, false, (form) => {
      form.querySelector(selector)!.remove();
    });
    expect(form.noValidate).toBe(false);
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const event = new Event("submit", { cancelable: true });
    form.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  },
);

it("enhances controls and announces unavailable delivery with focus", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const form = setup(false);
  const status = form.querySelector('[role="status"]')!;
  expect(form.noValidate).toBe(true);
  expect(form.querySelector("fieldset")).not.toBeDisabled();
  expect(status).toHaveAttribute("tabindex", "-1");
  expect(fireEvent.submit(form)).toBe(false);
  expect(status).toHaveTextContent(orderInquiryFixture.feedback.unavailable);
  expect(status).toHaveFocus();
  expect(fetch).not.toHaveBeenCalled();
});

it.each([true, false])(
  "opens invalid optional fields before focusing the first error (invalid phone: %s)",
  (invalidPhone) => {
    const form = setup(true, false, (form) => {
      const size = form.querySelector("#size")!;
      const details = document.createElement("details");
      size.before(details);
      details.append(size, form.querySelector("#size-error")!);
    });
    const phone = form.querySelector<HTMLInputElement>("#phone")!;
    const size = form.querySelector<HTMLInputElement>("#size")!;
    const details = form.querySelector("details")!;
    phone.value = invalidPhone ? "bad" : "+79990000000";
    size.value = "0";
    const first = invalidPhone ? phone : size;
    first.addEventListener("focus", () => expect(details.open).toBe(true));

    fireEvent.submit(form);

    expect(details.open).toBe(true);
    expect(size).toHaveAttribute("aria-invalid", "true");
    expect(first).toHaveFocus();
  },
);

it("marks all invalid fields and focuses the first one in DOM order", () => {
  const form = setup();
  const name = form.elements.namedItem("name") as HTMLInputElement;
  const consent = form.elements.namedItem("consent") as HTMLInputElement;
  name.value = "  ";
  consent.checked = false;
  fireEvent.submit(form);
  expect(name).toHaveFocus();
  expect(name).toHaveAttribute("aria-invalid", "true");
  expect(consent).toHaveAttribute("aria-invalid", "true");
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.invalid,
  );
});

it("handles validation without inline errors or requirement markers", () => {
  const form = setup(true, true, (form) => {
    form.querySelector("#name-error")!.remove();
    form.querySelector('[data-requirement="email"]')!.remove();
  });
  const name = form.elements.namedItem("name") as HTMLInputElement;
  name.value = "";
  fireEvent.submit(form);
  expect(name).toHaveAttribute("aria-invalid", "true");
  expect(name).toHaveFocus();
  expect(form.elements.namedItem("email")).not.toBeRequired();
});

it("shows one group error when both contact methods are empty", () => {
  const form = setup();
  const email = form.elements.namedItem("email") as HTMLInputElement;
  const phone = form.elements.namedItem("phone") as HTMLInputElement;
  email.value = "";
  phone.value = "";
  (form.elements.namedItem("consent") as HTMLInputElement).checked = false;
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);

  fireEvent.submit(form);

  expect(email).toHaveFocus();
  expect(email).toHaveAttribute("aria-invalid", "true");
  expect(phone).toHaveAttribute("aria-invalid", "true");
  expect(email).toHaveAttribute("aria-describedby", "contacts-error");
  expect(form.querySelector("#contacts-error")).toBeVisible();
  expect(form.elements.namedItem("consent")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  expect(fetch).not.toHaveBeenCalled();
});

it.each([
  ["email", "visitor@example.test"],
  ["phone", "+7 999 123-45-67"],
])("accepts an inquiry with only %s", async (name, value) => {
  const form = setup();
  (form.elements.namedItem("email") as HTMLInputElement).value = "";
  (form.elements.namedItem("phone") as HTMLInputElement).value = "";
  (form.elements.namedItem(name) as HTMLInputElement).value = value;
  const fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ accepted: true, receiptId: "synthetic-receipt" }),
  });
  vi.stubGlobal("fetch", fetch);

  fireEvent.submit(form);
  await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
});

it("submits exact FormData with context and safe fetch options", async () => {
  const form = setup(true, true, (form) => {
    const context = document.createElement("input");
    context.type = "hidden";
    context.name = "serviceId";
    context.value = "svetovye-bukvy";
    form.querySelector("fieldset")!.append(context);
  });
  const requestId = "12345678-1234-4123-8123-123456789abc";
  vi.spyOn(crypto, "randomUUID").mockReturnValue(requestId);
  const fetch = vi.fn().mockResolvedValue({ ok: false });
  vi.stubGlobal("fetch", fetch);
  (form.elements.namedItem("message") as HTMLTextAreaElement).value =
    "Keep my draft";
  (form.elements.namedItem("phone") as HTMLInputElement).value =
    "+7 900 123 45 67";
  const event = new Event("submit", { cancelable: true });
  form.dispatchEvent(event);
  expect(event.defaultPrevented).toBe(true);
  expect(fetch).toHaveBeenCalledWith("/fixture", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test",
      email: "a@example.test",
      contactMethod: "phone",
      phone: "+7 900 123 45 67",
      size: "",
      message: "Keep my draft",
      fileLink: "",
      serviceId: "svetovye-bukvy",
      consent: "on",
      requestId,
    }),
    signal: expect.any(AbortSignal),
    credentials: "omit",
    redirect: "error",
  });
  expect(form).toHaveAttribute("aria-busy", "true");
  expect(form.querySelector("button")).toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.sending,
  );
  await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
});

it.each(["http", "network", "json", "abort", "uuid"])(
  "restores state and preserves the draft after %s failure",
  async (kind) => {
    const form = setup();
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    message.value = "Keep my draft";
    const reset = vi.spyOn(form, "reset");
    const fetch = vi.fn().mockImplementation(async () => {
      if (kind === "network") {
        throw new TypeError("Offline");
      }
      if (kind === "abort") {
        throw new DOMException("Aborted", "AbortError");
      }
      return {
        ok: kind !== "http",
        json: async () => {
          throw new SyntaxError("Invalid JSON");
        },
      };
    });
    vi.stubGlobal("fetch", fetch);
    if (kind === "uuid") {
      vi.spyOn(crypto, "randomUUID").mockImplementation(() => {
        throw new Error("UUID unavailable");
      });
    }
    fireEvent.submit(form);
    await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
    expect(form.querySelector("fieldset")).not.toBeDisabled();
    expect(form.querySelector("button")).not.toBeDisabled();
    expect(message.value).toBe("Keep my draft");
    expect(reset).not.toHaveBeenCalled();
    const status = form.querySelector('[role="status"]')!;
    expect(status).toHaveTextContent(orderInquiryFixture.feedback.failure);
    expect(status).toHaveFocus();
  },
);

it(
  "resets only after confirmed receipt" + " and renews IDs after success",
  async () => {
    const form = setup();
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    message.value = "Keep my draft";
    const reset = vi.spyOn(form, "reset");
    const uuid = vi
      .spyOn(crypto, "randomUUID")
      .mockReturnValueOnce("12345678-1234-4123-8123-123456789abc")
      .mockReturnValueOnce("22345678-1234-4123-8123-123456789abc");
    let accept!: (value: unknown) => void;
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        new Promise((resolve) => {
          accept = resolve;
        }),
    });
    vi.stubGlobal("fetch", fetch);
    fireEvent.submit(form);
    await waitFor(() => expect(accept).toEqual(expect.any(Function)));
    expect(reset).not.toHaveBeenCalled();
    expect(message.value).toBe("Keep my draft");
    fireEvent.submit(form);
    expect(fetch).toHaveBeenCalledOnce();
    accept({ accepted: true, receiptId: "receipt-1" });
    await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
    expect(reset).toHaveBeenCalledOnce();
    expect(message.value).toBe("");
    const status = form.querySelector('[role="status"]')!;
    expect(status).toHaveTextContent(orderInquiryFixture.feedback.success);
    expect(status).toHaveFocus();
    message.value = "Keep my draft";
    fetch.mockResolvedValueOnce({ ok: false });
    fireEvent.submit(form);
    await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
    expect(uuid).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetch.mock.calls[0][1].body).requestId).not.toBe(
      JSON.parse(fetch.mock.calls[1][1].body).requestId,
    );
  },
);

it(
  "aborts at the configured timeout an" + "d clears the timeout after failure",
  async () => {
    vi.useFakeTimers();
    const abort = vi.spyOn(AbortController.prototype, "abort");
    const form = setup();
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    message.value = "Keep my draft";
    const timeout = vi.spyOn(window, "setTimeout");
    const clearTimeout = vi.spyOn(window, "clearTimeout");
    let signal!: AbortSignal;
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url, options) =>
          new Promise((_, reject) => {
            signal = options.signal;
            signal.addEventListener("abort", () => {
              reject(new DOMException("Aborted", "AbortError"));
            });
          }),
      ),
    );
    fireEvent.submit(form);
    await vi.advanceTimersByTimeAsync(999);
    expect(signal.aborted).toBe(false);
    expect(form).toHaveAttribute("aria-busy", "true");
    await vi.advanceTimersByTimeAsync(1);
    expect(abort).toHaveBeenCalledOnce();
    expect(signal.aborted).toBe(true);
    expect(form).not.toHaveAttribute("aria-busy");
    expect(form.querySelector("fieldset")).not.toBeDisabled();
    expect(form.querySelector("button")).not.toBeDisabled();
    expect(message.value).toBe("Keep my draft");
    expect(form.querySelector('[role="status"]')).toHaveFocus();
    expect(clearTimeout).toHaveBeenCalledWith(timeout.mock.results[0].value);
  },
);

it.each([true, false])(
  "clears the abort timer after settled HTTP ok=%s",
  async (ok) => {
    vi.useFakeTimers();
    const abort = vi.spyOn(AbortController.prototype, "abort");
    const form = setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok,
        json: async () => ({
          accepted: true,
          receiptId: "receipt-1",
        }),
      }),
    );
    fireEvent.submit(form);
    await vi.advanceTimersByTimeAsync(0);
    expect(form).not.toHaveAttribute("aria-busy");
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(1000);
    expect(abort).not.toHaveBeenCalled();
  },
);

it("reuses request IDs for retries and replaces them after edits", async () => {
  const form = setup();
  const fetch = vi
    .fn()
    .mockRejectedValueOnce(new Error("Offline"))
    .mockResolvedValue({ ok: false });
  vi.stubGlobal("fetch", fetch);
  const send = async () => {
    fireEvent.submit(form);
    await waitFor(() => expect(form).not.toHaveAttribute("aria-busy"));
  };
  await send();
  await send();
  const payload = (index: number) =>
    JSON.parse(fetch.mock.calls[index][1].body);
  expect(payload(0).requestId).toBe(payload(1).requestId);
  (form.elements.namedItem("name") as HTMLInputElement).value = "Edit";
  await send();
  expect(payload(2).requestId).not.toBe(payload(1).requestId);
});

it("aborts timed out submissions and restores controls", async () => {
  vi.useFakeTimers();
  const form = setup();
  vi.stubGlobal(
    "fetch",
    vi.fn(
      (_url, options) =>
        new Promise((_, reject) => {
          options.signal.addEventListener("abort", () =>
            reject(new Error("Timeout")),
          );
        }),
    ),
  );
  fireEvent.submit(form);
  await vi.advanceTimersByTimeAsync(1000);
  expect(form).not.toHaveAttribute("aria-busy");
  expect(form.querySelector("button")).not.toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveTextContent(
    orderInquiryFixture.feedback.failure,
  );
});
