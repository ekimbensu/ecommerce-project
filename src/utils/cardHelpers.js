export const digitsOnly = (value) => String(value).replace(/\D/g, "");

export const formatCardNumber = (value) =>
  digitsOnly(value)
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

export const maskCardNumber = (cardNo) => {
  const digits = digitsOnly(cardNo);
  if (digits.length < 8) return digits;
  return `${digits.slice(0, 4)} ${digits.slice(4, 6)}** **** ${digits.slice(-4)}`;
};

export const cardBrand = (cardNo) => {
  const digits = digitsOnly(cardNo);
  if (digits.startsWith("4")) return "Visa";
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "Amex";
  if (/^9792/.test(digits)) return "Troy";
  return "Card";
};

export const isExpired = (month, year, now = new Date()) => {
  const expireMonth = Number(month);
  const expireYear = Number(year);
  return expireYear < now.getFullYear() || (expireYear === now.getFullYear() && expireMonth < now.getMonth() + 1);
};

export const installmentOptions = (total) =>
  [1, 2, 3, 6, 9].map((count) => ({
    count,
    monthly: Math.round((total / count) * 100) / 100,
    total,
  }));