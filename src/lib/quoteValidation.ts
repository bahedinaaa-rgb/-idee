export interface QuoteFormValues {
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  service: string;
  location: string;
  description: string;
  budget: string;
  preferredContact: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\s-]{7,20}$/;

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.propertyType) {
    errors.propertyType = "Please select a property type.";
  }
  if (!values.service) {
    errors.service = "Please select a service.";
  }
  if (!values.location.trim()) {
    errors.location = "Please tell us the property location or postcode.";
  }
  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = "Please describe the project in at least a sentence or two.";
  }
  if (!values.preferredContact) {
    errors.preferredContact = "Please choose how we should contact you.";
  }

  return errors;
}
