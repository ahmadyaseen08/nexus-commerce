export const isNonEmpty = (value) => String(value ?? '').trim().length > 0;

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? '').trim());

export const isValidPhone = (value) => String(value ?? '').replace(/\D/g, '').length >= 7;

// Returns an object of { field: message }. Empty object means the form is valid.
export function validateCheckoutForm(v) {
  const errors = {};
  if (!isNonEmpty(v.name)) errors.name = 'Enter your full name.';
  if (!isValidEmail(v.email)) errors.email = 'Enter a valid email address, like name@example.com.';
  if (!isValidPhone(v.phone)) errors.phone = 'Enter a phone number with at least 7 digits.';
  if (!isNonEmpty(v.street)) errors.street = 'Enter your street address.';
  if (!isNonEmpty(v.city)) errors.city = 'Enter your city.';
  if (!isNonEmpty(v.country)) errors.country = 'Enter your country.';
  return errors;
}

export function validateContactForm(v) {
  const errors = {};
  const subject = String(v.subject ?? '').trim();
  const message = String(v.message ?? '').trim();
  if (!isNonEmpty(v.name)) errors.name = 'Enter your name.';
  if (!isValidEmail(v.email)) errors.email = 'Enter a valid email address, like name@example.com.';
  if (!subject) errors.subject = 'Enter a subject.';
  else if (subject.length > 120) errors.subject = 'Keep the subject under 120 characters.';
  if (message.length < 10) errors.message = 'Write at least 10 characters so we can help.';
  else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.';
  return errors;
}
