// The widget adapter binds one-time Yandex tokens to a single form.
import { afterEach, expect, it, vi } from "vitest";
import { initializeSmartCaptcha } from "@/components/forms/order-form/smartCaptcha";

afterEach(() => {
  delete window.smartCaptcha;
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

it("renders a Russian widget and supplies its token to the form", async () => {
  document.body.innerHTML = "<form><div data-smartcaptcha></div></form>";
  const container = document.querySelector<HTMLElement>("[data-smartcaptcha]")!;
  let onToken: ((token: string) => void) | undefined;
  const api = {
    render: vi.fn((_container, options) => {
      onToken = options.callback;
      return "widget-1";
    }),
    reset: vi.fn(),
    subscribe: vi.fn(() => vi.fn()),
  };
  window.smartCaptcha = api;

  const controls = await initializeSmartCaptcha(
    container,
    "public-test-key",
    vi.fn(),
    vi.fn(),
  );

  expect(api.render).toHaveBeenCalledWith(container, {
    sitekey: "public-test-key",
    hl: "ru",
    callback: expect.any(Function),
  });
  onToken?.("synthetic-token");
  expect(
    document.querySelector<HTMLInputElement>('form input[name="captchaToken"]')
      ?.value,
  ).toBe("synthetic-token");
  expect(controls.getToken()).toBe("synthetic-token");
});

it("clears expired tokens, reports failure and resets the widget", async () => {
  document.body.innerHTML = "<form><div data-smartcaptcha></div></form>";
  const container = document.querySelector<HTMLElement>("[data-smartcaptcha]")!;
  const subscriptions = new Map<string, () => void>();
  const expired = vi.fn();
  const failure = vi.fn();
  const api = {
    render: vi.fn(() => "widget-2"),
    reset: vi.fn(),
    subscribe: vi.fn((_id, event, callback) => {
      subscriptions.set(event, callback);
      return vi.fn();
    }),
  };
  window.smartCaptcha = api;

  const controls = await initializeSmartCaptcha(
    container,
    "public-test-key",
    expired,
    failure,
  );
  const token = document.querySelector<HTMLInputElement>(
    'input[name="captchaToken"]',
  )!;
  token.value = "expired-token";
  subscriptions.get("token-expired")?.();
  expect(token.value).toBe("");
  expect(expired).toHaveBeenCalledOnce();
  subscriptions.get("network-error")?.();
  subscriptions.get("javascript-error")?.();
  expect(failure).toHaveBeenCalledTimes(2);

  token.value = "another-token";
  controls.reset();
  expect(token.value).toBe("");
  expect(api.reset).toHaveBeenCalledWith("widget-2");
});

it("loads the API once and keeps concurrent form widgets isolated", async () => {
  document.body.innerHTML =
    '<form id="first"><div data-smartcaptcha></div></form>' +
    '<form id="second"><div data-smartcaptcha></div></form>';
  const [first, second] = Array.from(
    document.querySelectorAll<HTMLElement>("[data-smartcaptcha]"),
  );
  let widgetSequence = 0;
  const api = {
    render: vi.fn(
      (
        _container,
        _options: {
          callback: (token: string) => void;
          sitekey: string;
          hl: "ru";
        },
      ) => `widget-${++widgetSequence}`,
    ),
    reset: vi.fn(),
    subscribe: vi.fn(() => vi.fn()),
  };

  const firstInitialization = initializeSmartCaptcha(
    first,
    "first-key",
    vi.fn(),
    vi.fn(),
  );
  const secondInitialization = initializeSmartCaptcha(
    second,
    "second-key",
    vi.fn(),
    vi.fn(),
  );

  const scripts = document.querySelectorAll<HTMLScriptElement>(
    'script[src*="smartcaptcha.cloud.yandex.ru/captcha.js"]',
  );
  expect(scripts).toHaveLength(1);

  window.smartCaptcha = api;
  const callbackName = new URL(scripts[0].src).searchParams.get("onload")!;
  (window as unknown as Record<string, () => void>)[callbackName]();

  const [firstControls, secondControls] = await Promise.all([
    firstInitialization,
    secondInitialization,
  ]);

  expect(api.render).toHaveBeenCalledTimes(2);
  expect(api.render).toHaveBeenNthCalledWith(
    1,
    first,
    expect.objectContaining({ sitekey: "first-key" }),
  );
  expect(api.render).toHaveBeenNthCalledWith(
    2,
    second,
    expect.objectContaining({ sitekey: "second-key" }),
  );
  expect(first.querySelector('input[name="captchaToken"]')).toBeNull();
  expect(
    document.querySelector('#first input[name="captchaToken"]'),
  ).not.toBeNull();
  expect(
    document.querySelector('#second input[name="captchaToken"]'),
  ).not.toBeNull();
  api.render.mock.calls[0][1].callback("first-token");
  expect(firstControls.getToken()).toBe("first-token");
  expect(secondControls.getToken()).toBe("");
  api.render.mock.calls[1][1].callback("second-token");
  expect(firstControls.getToken()).toBe("first-token");
  expect(secondControls.getToken()).toBe("second-token");
});
