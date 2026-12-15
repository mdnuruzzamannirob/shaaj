export function normalizeFullName(value: string): string | null {
  const name = value.trim().normalize('NFC');
  return name.length > 0 && name.length <= 120 ? name : null;
}

export function normalizePhone(value: string): string | null {
  const phone = value.trim().replace(/^\+880/, '0');
  return /^01[3-9]\d{8}$/.test(phone) ? phone : null;
}
