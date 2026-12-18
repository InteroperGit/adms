# `src/components/forms/`

[Back to the project file index](project-index.md)

- [`src/components/forms/callback/CallbackDialog.astro`](../../src/components/forms/callback/CallbackDialog.astro)
  — Renders Callback Dialog using `@/components/ui/Link.astro`.
- [`src/components/forms/callback/CallbackDialog.test.ts`](../../src/components/forms/callback/CallbackDialog.test.ts)
  — Checks `renders a labeled dialog with disabled submission`.
- [`src/components/forms/led-letters/LedLettersChoice.astro`](../../src/components/forms/led-letters/LedLettersChoice.astro)
  — Renders Led Letters Choice from component props.
- [`src/components/forms/led-letters/LedLettersChoice.test.ts`](../../src/components/forms/led-letters/LedLettersChoice.test.ts)
  — Checks `renders an accessible select with options and an inline error`.
- [`src/components/forms/led-letters/LedLettersDetails.astro`](../../src/components/forms/led-letters/LedLettersDetails.astro)
  — Renders Led Letters Details using
  `@/components/forms/led-letters/LedLettersChoice.astro`,
  `@/components/forms/led-letters/LedLettersField.astro`,
  `@/components/forms/led-letters/LedLettersGroup.astro`.
- [`src/components/forms/led-letters/LedLettersField.astro`](../../src/components/forms/led-letters/LedLettersField.astro)
  — Renders Led Letters Field from component props.
- [`src/components/forms/led-letters/LedLettersField.test.ts`](../../src/components/forms/led-letters/LedLettersField.test.ts)
  — Checks `connects the label, required state and inline error` and
  `renders a message as a full-width textarea control`.
- [`src/components/forms/led-letters/LedLettersForm.astro`](../../src/components/forms/led-letters/LedLettersForm.astro)
  — Renders Led Letters Form using
  `@/components/forms/led-letters/LedLettersDetails.astro`,
  `@/components/forms/order-form/OrderForm.astro`.
- [`src/components/forms/led-letters/LedLettersForm.test.ts`](../../src/components/forms/led-letters/LedLettersForm.test.ts)
  — Checks `renders the lettering form with shared contact controls` and
  `uses the default service with accessible field groups`.
- [`src/components/forms/led-letters/LedLettersGroup.astro`](../../src/components/forms/led-letters/LedLettersGroup.astro)
  — Renders Led Letters Group with content supplied through its slot.
- [`src/components/forms/led-letters/ledLettersConfig.ts`](../../src/components/forms/led-letters/ledLettersConfig.ts)
  — Exposes `fields`, `choices`, `groups`.
- [`src/components/forms/order-form/OrderConsent.astro`](../../src/components/forms/order-form/OrderConsent.astro)
  — Renders Order Consent.
- [`src/components/forms/order-form/OrderConsent.test.ts`](../../src/components/forms/order-form/OrderConsent.test.ts)
  — Checks `keeps consent required with links to both legal documents`.
- [`src/components/forms/order-form/OrderForm.astro`](../../src/components/forms/order-form/OrderForm.astro)
  — Renders Order Form using `@/components/ui/Button.astro`,
  `./OrderSubmissionStatus.astro`, `./OrderConsent.astro`,
  `./OrderSmartCaptcha.astro`.
- [`src/components/forms/order-form/OrderForm.test.ts`](../../src/components/forms/order-form/OrderForm.test.ts)
  — Tests `@/components/forms/order-form/OrderForm.astro`.
- [`src/components/forms/order-form/OrderFormContactFields.astro`](../../src/components/forms/order-form/OrderFormContactFields.astro)
  — Renders Order Form Contact Fields using
  `@/components/forms/order-inquiry/fields/InquiryTextField.astro`.
- [`src/components/forms/order-form/OrderFormContactFields.test.ts`](../../src/components/forms/order-form/OrderFormContactFields.test.ts)
  — Checks `renders contact controls in order with their input attributes` and
  `shows the shared contact rule and keeps both contact methods optional`.
- [`src/components/forms/order-form/OrderFormDetails.astro`](../../src/components/forms/order-form/OrderFormDetails.astro)
  — Renders Order Form Details with content supplied through its slot.
- [`src/components/forms/order-form/OrderFormDetails.test.ts`](../../src/components/forms/order-form/OrderFormDetails.test.ts)
  — Checks `renders a closed disclosure with its heading and slotted fields`.
- [`src/components/forms/order-form/OrderSmartCaptcha.astro`](../../src/components/forms/order-form/OrderSmartCaptcha.astro)
  — Renders Order Smart Captcha from component props.
- [`src/components/forms/order-form/OrderSmartCaptcha.test.ts`](../../src/components/forms/order-form/OrderSmartCaptcha.test.ts)
  — Checks
  `renders the hidden accessible challenge mount point with its site key`.
- [`src/components/forms/order-form/OrderSubmissionStatus.astro`](../../src/components/forms/order-form/OrderSubmissionStatus.astro)
  — Renders Order Submission Status from component props.
- [`src/components/forms/order-form/OrderSubmissionStatus.test.ts`](../../src/components/forms/order-form/OrderSubmissionStatus.test.ts)
  — Checks `keeps an accessible live status and shows unavailable feedback` and
  `keeps available status empty`.
- [`src/components/forms/order-form/orderForm.behavior.test.ts`](../../src/components/forms/order-form/orderForm.behavior.test.ts)
  — Checks `requires a valid widget token and reuses retry identity` and
  `keeps submission unavailable when the CAPTCHA site key is missing`.
- [`src/components/forms/order-form/orderForm.ts`](../../src/components/forms/order-form/orderForm.ts)
  — Exposes `initializeOrderForm`.
- [`src/components/forms/order-form/orderFormFields.test.ts`](../../src/components/forms/order-form/orderFormFields.test.ts)
  — Checks `provides the shared contact fields in display order`.
- [`src/components/forms/order-form/orderFormFields.ts`](../../src/components/forms/order-form/orderFormFields.ts)
  — Exposes `orderForm`.
- [`src/components/forms/order-form/smartCaptcha.test.ts`](../../src/components/forms/order-form/smartCaptcha.test.ts)
  — Checks `renders a Russian widget and supplies its token to the form` and
  `clears expired tokens, reports failure and resets the widget`.
- [`src/components/forms/order-form/smartCaptcha.ts`](../../src/components/forms/order-form/smartCaptcha.ts)
  — Exposes `SmartCaptchaControls`, `initializeSmartCaptcha`.
- [`src/components/forms/order-inquiry/OrderInquiryForm.astro`](../../src/components/forms/order-inquiry/OrderInquiryForm.astro)
  — Renders Order Inquiry Form using `./fields/InquiryDetailsFields.astro`,
  `@/components/forms/order-form/OrderForm.astro`.
- [`src/components/forms/order-inquiry/OrderInquiryForm.test.ts`](../../src/components/forms/order-inquiry/OrderInquiryForm.test.ts)
  — Checks
  `groups both subsections and protected controls in the disabled fieldset` and
  `keeps delivery disabled and provides live and no-JS feedback`.
- [`src/components/forms/order-inquiry/fields/InquiryAdvertisingTypeOption.astro`](../../src/components/forms/order-inquiry/fields/InquiryAdvertisingTypeOption.astro)
  — Renders Inquiry Advertising Type Option from component props.
- [`src/components/forms/order-inquiry/fields/InquiryAdvertisingTypeOption.test.ts`](../../src/components/forms/order-inquiry/fields/InquiryAdvertisingTypeOption.test.ts)
  — Checks
  `renders an unchecked option with its accessible name and submission label`.
- [`src/components/forms/order-inquiry/fields/InquiryAdvertisingTypes.astro`](../../src/components/forms/order-inquiry/fields/InquiryAdvertisingTypes.astro)
  — Renders Inquiry Advertising Types using
  `./InquiryAdvertisingTypeOption.astro`.
- [`src/components/forms/order-inquiry/fields/InquiryAdvertisingTypes.test.ts`](../../src/components/forms/order-inquiry/fields/InquiryAdvertisingTypes.test.ts)
  — Checks `renders labeled checkboxes in the configured submission order`.
- [`src/components/forms/order-inquiry/fields/InquiryDetailsFields.astro`](../../src/components/forms/order-inquiry/fields/InquiryDetailsFields.astro)
  — Renders Inquiry Details Fields using `./InquiryAdvertisingTypes.astro`,
  `./InquiryTextField.astro`.
- [`src/components/forms/order-inquiry/fields/InquiryDetailsFields.test.ts`](../../src/components/forms/order-inquiry/fields/InquiryDetailsFields.test.ts)
  — Checks `renders the description without a file upload panel`.
- [`src/components/forms/order-inquiry/fields/InquiryTextField.astro`](../../src/components/forms/order-inquiry/fields/InquiryTextField.astro)
  — Renders Inquiry Text Field from component props.
- [`src/components/forms/order-inquiry/fields/InquiryTextField.test.ts`](../../src/components/forms/order-inquiry/fields/InquiryTextField.test.ts)
  — Checks `associates textarea label, hint and error IDs`.
- [`src/components/forms/order-layout/OrderContactCard.astro`](../../src/components/forms/order-layout/OrderContactCard.astro)
  — Renders Order Contact Card from component props.
- [`src/components/forms/order-layout/OrderGuidanceCard.astro`](../../src/components/forms/order-layout/OrderGuidanceCard.astro)
  — Renders Order Guidance Card from component props.
- [`src/components/forms/order-layout/OrderLayout.astro`](../../src/components/forms/order-layout/OrderLayout.astro)
  — Renders Order Layout using
  `@/components/forms/order-layout/OrderContactCard.astro`,
  `@/components/forms/order-layout/OrderGuidanceCard.astro`.
- [`src/components/forms/order-layout/OrderLayout.test.ts`](../../src/components/forms/order-layout/OrderLayout.test.ts)
  — Checks `renders guidance, phone contacts and the caller form slot` and
  `supports the homepage heading level`.
