export function isValidPhone(phone) {
  if (typeof phone !== "string") return false;
  const value = phone.trim();
  if (!value) return false;
  // Only digits allowed, optionally a leading +
  if (!/^\+?\d+$/.test(value)) return false;
  const digits = value.startsWith("+") ? value.slice(1) : value;
  // reasonable length: between 7 and 15 digits
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const value = email.trim();
  if (!value) return false;
  // basic email pattern: local@domain.tld
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
}

export default { isValidPhone, isValidEmail };
