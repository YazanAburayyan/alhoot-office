// Shared by the client form and the API route.

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/**
 * Normalizes user input to the local Saudi mobile format 05XXXXXXXX.
 * Accepts Arabic-Indic digits, spaces/dashes, and +966 / 00966 / 966 prefixes.
 * Returns null when the result is not a valid Saudi mobile number.
 */
export function normalizeSaudiMobile(input: string): string | null {
  let s = input
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[\s\-()]/g, "");

  if (s.startsWith("+966")) s = "0" + s.slice(4);
  else if (s.startsWith("00966")) s = "0" + s.slice(5);
  else if (s.startsWith("966")) s = "0" + s.slice(3);
  else if (/^5\d{8}$/.test(s)) s = "0" + s;

  return /^05\d{8}$/.test(s) ? s : null;
}
