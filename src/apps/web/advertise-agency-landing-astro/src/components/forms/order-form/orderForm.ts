import type { OrderInquiryContent } from "@/types/orderInquiry";
import { getPhoneValidationError } from "@/validation/inquiry/phone";
import {
  initializeSmartCaptcha,
  type SmartCaptchaControls,
} from "./smartCaptcha";

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const CONTROL_SELECTOR = 'input:not([type="hidden"]), textarea, select';
const WHITESPACE_PATTERN = /\s+/g;

const initializedForms = new WeakSet<HTMLFormElement>();

export function initializeOrderForm(form: HTMLFormElement): void {
  const alreadyInitialized = initializedForms.has(form);
  if (alreadyInitialized) {
    return;
  }
  const fields = form.querySelector<HTMLFieldSetElement>("fieldset");
  const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
  const status = form.querySelector<HTMLElement>('[role="status"]');
  const hasRequiredMarkup = Boolean(fields && button && status);
  const isRequiredMarkupMissing = !hasRequiredMarkup;
  if (isRequiredMarkupMissing) {
    return;
  }
  const formFields = fields as HTMLFieldSetElement;
  const submitButton = button as HTMLButtonElement;
  const statusElement = status as HTMLElement;
  initializedForms.add(form);
  const signalController = new AbortController();
  const { signal } = signalController;
  // Status receives focus after async outcomes so keyboard users hear them.
  statusElement.tabIndex = -1;

  const feedback: OrderInquiryContent["feedback"] = JSON.parse(
    form.dataset.feedback ?? "{}",
  );
  const enabled = form.dataset.enabled === "true";
  const captchaContainer = form.querySelector<HTMLElement>(
    "[data-smartcaptcha]",
  );
  const captchaSiteKey = captchaContainer?.dataset.sitekey?.trim() ?? "";
  const captchaRequired = captchaContainer !== null;
  // Consent sits outside the disabled fieldset but still requires validation.
  const controls = [...form.querySelectorAll<Control>(CONTROL_SELECTOR)];
  const contactGroup = form.querySelector<HTMLElement>("[data-contact-group]");
  const contactError = contactGroup?.querySelector<HTMLElement>(
    "[data-contact-error]",
  );
  const contacts = ["email", "phone"].map((name) =>
    form.elements.namedItem(name),
  );
  const contactControls = contacts.filter(
    (control): control is HTMLInputElement =>
      control instanceof HTMLInputElement,
  );
  const contactErrorId = contactError?.id;
  for (const control of contactControls) {
    const descriptions = control.getAttribute("aria-describedby") ?? "";
    if (
      contactErrorId &&
      !descriptions.split(WHITESPACE_PATTERN).includes(contactErrorId)
    ) {
      control.setAttribute(
        "aria-describedby",
        `${descriptions} ${contactErrorId}`.trim(),
      );
    }
  }
  const typeLabel = form.dataset.inquiryTypesLabel;
  const types = [
    ...form.querySelectorAll<HTMLInputElement>("[data-inquiry-type]"),
  ];
  const description = form.elements.namedItem("message");

  function inquiryMessage(control: Control): string {
    const hasInquiryContext = control === description && Boolean(typeLabel);
    const isInquiryContextMissing = !hasInquiryContext;
    if (isInquiryContextMissing) {
      return control.value;
    }
    const labels = types
      .filter((option) => option.checked)
      .map((option) => option.dataset.inquiryType);
    return labels.length
      ? `${typeLabel}: ${labels.join(", ")}\n${control.value}`
      : control.value;
  }
  let sending = false;
  let previousPayload = "";
  let requestId = "";
  let captcha: SmartCaptchaControls | undefined;

  form.addEventListener(
    "reset",
    () => {
      form
        .querySelectorAll<HTMLDetailsElement>("details")
        .forEach((details) => {
          details.open = false;
        });
    },
    { signal },
  );

  document.addEventListener(
    "astro:before-swap",
    () => {
      signalController.abort();
      captcha?.destroy();
    },
    { once: true, signal },
  );

  function focusStatus() {
    statusElement.focus({ preventScroll: true });
  }

  function showError(control: Control): boolean {
    const error = form.querySelector<HTMLElement>(`#${control.id}-error`);
    const isCheckbox =
      control instanceof HTMLInputElement && control.type === "checkbox";
    const isMissingRequired = control.required && !control.value.trim();
    const isMissingCheckbox =
      isCheckbox && control.required && !control.checked;
    const isTooLong =
      "maxLength" in control &&
      control.maxLength > 0 &&
      inquiryMessage(control).length > control.maxLength;
    const hasTypeMismatch = control.validity.typeMismatch;
    const isInvalidNativeValue = !control.validity.valid;
    const hasInvalidPhoneFormat = isInvalidPhoneFormat(control);
    const hasInvalidPhoneLength = isInvalidPhoneLength(control);
    const isMissingRequiredValue = !isCheckbox && isMissingRequired;
    let message = "";
    if (isMissingCheckbox) {
      message = feedback.required;
    } else if (isMissingRequiredValue) {
      message = feedback.required;
    } else if (isTooLong) {
      message = feedback.tooLong;
    } else if (hasTypeMismatch) {
      message =
        control instanceof HTMLInputElement && control.type === "email"
          ? feedback.email
          : control.validationMessage;
    } else if (hasInvalidPhoneFormat) {
      message =
        "\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 \u043d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430.";
    } else if (hasInvalidPhoneLength) {
      message =
        "\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430: \u043e\u0442 7 \u0434\u043e 15 \u0446\u0438\u0444\u0440.";
    } else if (isInvalidNativeValue) {
      // Numeric ranges, steps and other native constraints remain enforced.
      message = control.validationMessage;
    }
    control.setAttribute("aria-invalid", String(Boolean(message)));
    const hasErrorElement = Boolean(error);
    if (hasErrorElement) {
      const errorElement = error as HTMLElement;
      errorElement.textContent = message;
      errorElement.hidden = !message;
    }
    return !message;
  }

  function isInvalidPhoneFormat(control: Control): boolean {
    return (
      control instanceof HTMLInputElement &&
      control.type === "tel" &&
      Boolean(control.value.trim()) &&
      getPhoneValidationError(control.value) === "format"
    );
  }

  function isInvalidPhoneLength(control: Control): boolean {
    return (
      control instanceof HTMLInputElement &&
      control.type === "tel" &&
      Boolean(control.value.trim()) &&
      getPhoneValidationError(control.value) === "length"
    );
  }

  function validateContactGroup(): boolean {
    if (!contactGroup || !contactError) {
      return true;
    }
    const hasContact = contactControls.some((control) => control.value.trim());
    contactError.hidden = hasContact;
    for (const control of contactControls) {
      control.setAttribute("aria-invalid", String(!hasContact));
    }
    return hasContact;
  }

  // Cancel native submission even when delivery is unavailable.
  form.addEventListener(
    "submit",
    async (event) => {
      event.preventDefault();
      const isDuplicateSubmission = sending;
      if (isDuplicateSubmission) {
        return;
      }
      const isDeliveryUnavailable = !enabled;
      if (isDeliveryUnavailable) {
        statusElement.textContent = feedback.unavailable;
        focusStatus();
        return;
      }
      const invalidControls = controls.filter((control) => !showError(control));
      if (
        contactControls.length &&
        contactControls.every((control) => !control.value.trim()) &&
        !validateContactGroup()
      ) {
        const firstContact = contactControls[0];
        if (firstContact && !invalidControls.includes(firstContact)) {
          invalidControls.push(firstContact);
          invalidControls.sort(
            (a, b) => controls.indexOf(a) - controls.indexOf(b),
          );
        }
      }
      const hasInvalidControls = invalidControls.length > 0;
      if (hasInvalidControls) {
        statusElement.textContent = feedback.invalid;
        for (const control of invalidControls) {
          const details = control.closest("details");
          const hasDetails = Boolean(details);
          if (hasDetails) {
            const detailsElement = details as HTMLDetailsElement;
            detailsElement.open = true;
          }
        }
        invalidControls[0]?.focus();
        return;
      }

      const hasContact = validateContactGroup();
      if (!hasContact) {
        statusElement.textContent = feedback.invalid;
        contactControls[0]?.focus();
        return;
      }

      const captchaField = form.querySelector<HTMLInputElement>(
        'input[name="captchaToken"]',
      );
      const isCaptchaMissing = captchaRequired && !captchaField?.value;
      if (isCaptchaMissing) {
        statusElement.textContent = feedback.captchaRequired;
        captchaContainer?.focus({ preventScroll: true });
        return;
      }

      const payload = Object.fromEntries(new FormData(form));
      const hasInquiryDescription =
        Boolean(typeLabel) && description instanceof HTMLTextAreaElement;
      if (hasInquiryDescription) {
        payload.message = inquiryMessage(description);
      }
      // New CAPTCHA tokens leave the retry-stable inquiry identity unchanged.
      const identityPayload = { ...payload };
      delete identityPayload.captchaToken;
      const serialized = JSON.stringify(identityPayload);
      const controller = new AbortController();
      const timeout = window.setTimeout(
        () => controller.abort(),
        Number(form.dataset.timeout),
      );
      sending = true;
      formFields.disabled = true;
      submitButton.disabled = true;
      form.setAttribute("aria-busy", "true");
      statusElement.textContent = feedback.sending;
      try {
        const isNewPayload = serialized !== previousPayload;
        if (isNewPayload) {
          requestId = crypto.randomUUID();
          previousPayload = serialized;
        }
        const response = await fetch(form.dataset.endpoint ?? "", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, requestId }),
          signal: controller.signal,
          credentials: "omit",
          redirect: "error",
        });
        const isRejectedResponse = !response.ok;
        if (isRejectedResponse) {
          throw new Error("Delivery rejected");
        }
        const result: unknown = await response.json();
        const isInvalidAcceptance =
          !result ||
          typeof result !== "object" ||
          !("accepted" in result) ||
          result.accepted !== true ||
          !("receiptId" in result) ||
          typeof result.receiptId !== "string" ||
          !result.receiptId.trim();
        if (isInvalidAcceptance) {
          throw new Error("Acceptance not confirmed");
        }
        form.reset();
        previousPayload = "";
        requestId = "";
        statusElement.textContent = feedback.success;
        focusStatus();
      } catch {
        statusElement.textContent = feedback.failure;
        focusStatus();
      } finally {
        captcha?.reset();
        window.clearTimeout(timeout);
        sending = false;
        formFields.disabled = false;
        submitButton.disabled = false;
        form.removeAttribute("aria-busy");
      }
    },
    { signal },
  );

  controls.forEach((control) =>
    control.addEventListener(
      "input",
      () => {
        const wasControlInvalid =
          control.getAttribute("aria-invalid") === "true";
        let isContactGroupValid = true;
        if (contactError && !contactError.hidden) {
          isContactGroupValid = validateContactGroup();
        }
        const shouldValidateDescription =
          types.includes(control as HTMLInputElement) &&
          description instanceof HTMLTextAreaElement &&
          description.getAttribute("aria-invalid") === "true";
        if (shouldValidateDescription) {
          showError(description);
        }
        const shouldValidateControl =
          isContactGroupValid &&
          (wasControlInvalid ||
            control.getAttribute("aria-invalid") === "true");
        if (shouldValidateControl) {
          showError(control);
        }
      },
      { signal },
    ),
  );
  const shouldInitializeCaptcha = captchaRequired && enabled;
  if (shouldInitializeCaptcha) {
    submitButton.disabled = true;
    const hasCaptchaConfiguration = Boolean(captchaSiteKey && captchaContainer);
    const isCaptchaConfigurationMissing = !hasCaptchaConfiguration;
    if (isCaptchaConfigurationMissing) {
      statusElement.textContent = enabled
        ? feedback.captchaUnavailable
        : feedback.unavailable;
    } else {
      statusElement.textContent = feedback.captchaLoading;
      captchaContainer.addEventListener(
        "captcha-token",
        () => {
          const shouldClearCaptchaStatus =
            statusElement.textContent === feedback.captchaExpired ||
            statusElement.textContent === feedback.captchaUnavailable;
          if (shouldClearCaptchaStatus) {
            statusElement.textContent = "";
          }
        },
        { signal },
      );
      void initializeSmartCaptcha(
        captchaContainer,
        captchaSiteKey,
        () => {
          statusElement.textContent = feedback.captchaExpired;
        },
        () => {
          statusElement.textContent = feedback.captchaUnavailable;
        },
      )
        .then((controls) => {
          const wasAborted = signal.aborted;
          if (wasAborted) {
            controls.destroy();
            return;
          }
          captcha = controls;
          submitButton.disabled = !enabled;
          statusElement.textContent = enabled ? "" : feedback.unavailable;
        })
        .catch(() => {
          statusElement.textContent = feedback.captchaUnavailable;
        });
    }
  }
  // Enhance only after the protective submit handler is registered.
  form.noValidate = true;
  formFields.disabled = false;
  const shouldDisableUnavailableForm = !enabled;
  if (shouldDisableUnavailableForm) {
    submitButton.disabled = true;
  }
  const hasCaptchaKey = Boolean(captchaRequired && captchaSiteKey);
  const isCaptchaKeyUnavailable = !hasCaptchaKey;
  if (isCaptchaKeyUnavailable) {
    submitButton.disabled = true;
    const shouldShowCaptchaUnavailable = enabled;
    if (shouldShowCaptchaUnavailable) {
      statusElement.textContent = feedback.captchaUnavailable;
    }
  }
}
