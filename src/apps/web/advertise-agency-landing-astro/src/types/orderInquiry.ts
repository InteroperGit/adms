export interface InquiryField {
  label: string;
  hint: string;
  required: boolean;
  maxLength: number;
  placeholder: string;
}

export interface OrderFormContactField<
  Type extends "text" | "email" | "tel",
  Autocomplete extends "name" | "email" | "tel",
> extends InquiryField {
  type: Type;
  autocomplete: Autocomplete;
}

export interface OrderInquiryContent {
  title: string;
  subtitle: string;
  guidance: { title: string; items: string[]; callTitle: string };
  advertisingTypes: {
    label: string;
    hint: string;
    options: { id: string; label: string }[];
  };
  privacyLabel: string;
  submitLabel: string;
  consent: { approved: boolean; label: string };
  orderFormSubmission: {
    enabled: boolean;
    endpoint: string;
    timeoutMs: number;
  };
  fields: {
    message: InquiryField & { required: false };
  };
  orderForm: {
    fields: {
      name: OrderFormContactField<"text", "name"> & { required: true };
      email: OrderFormContactField<"email", "email"> & { required: false };
      phone: OrderFormContactField<"tel", "tel"> & { required: false };
    };
  };
  feedback: {
    unavailable: string;
    noJavaScript: string;
    invalid: string;
    sending: string;
    success: string;
    failure: string;
    required: string;
    email: string;
    tooLong: string;
    captchaLoading: string;
    captchaUnavailable: string;
    captchaRequired: string;
    captchaExpired: string;
  };
}
