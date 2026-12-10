export interface InquiryField {
  label: string;
  hint: string;
  required: boolean;
  maxLength: number;
  placeholder: string;
}

export interface OrderInquiryContent {
  title: string;
  subtitle: string;
  guidance: { title: string; items: string[]; callTitle: string };
  detailsTitle: string;
  advertisingTypes: {
    label: string;
    hint: string;
    options: { id: string; label: string }[];
  };
  files: { label: string; hint: string };
  contactTitle: string;
  submitHint: string;
  requiredNote: string;
  privacyLabel: string;
  submitLabel: string;
  consent: { approved: boolean; label: string };
  orderFormSubmission: {
    enabled: boolean;
    endpoint: string;
    timeoutMs: number;
  };
  fields: {
    name: InquiryField & { required: true };
    email: InquiryField & { required: true };
    phone: InquiryField & { required: false };
    message: InquiryField & { required: true };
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
