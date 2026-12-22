const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;

const cleanSingleLine = (value) =>
  typeof value === 'string'
    ? value.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
    : '';

const cleanMultiLine = (value) =>
  typeof value === 'string'
    ? value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()
    : '';

export function validateInquiry(payload = {}) {
  const values = {
    name: cleanSingleLine(payload.name),
    email: cleanSingleLine(payload.email).toLowerCase(),
    phone: cleanSingleLine(payload.phone),
    subject: cleanSingleLine(payload.subject),
    message: cleanMultiLine(payload.message),
  };

  const errors = {};

  if (!values.name) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  } else if (values.name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!values.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email) || values.email.length > 180) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone && !PHONE_PATTERN.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number (7–20 digits).';
  }

  if (!values.subject) {
    errors.subject = 'Please add a subject for your inquiry.';
  } else if (values.subject.length > 180) {
    errors.subject = 'Subject must be 180 characters or fewer.';
  }

  if (!values.message) {
    errors.message = 'Please enter your message.';
  } else if (values.message.length < 15) {
    errors.message = 'Please include at least 15 characters so we can understand your request.';
  } else if (values.message.length > 4000) {
    errors.message = 'Message must be 4000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values,
  };
}
