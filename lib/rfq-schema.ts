// Shared RFQ field rules, used by the client form and the API route.
export const MAX_TOTAL_BYTES = 25 * 1024 * 1024;
export const ALLOWED_EXT = ["pdf", "dwg", "dxf", "xlsx", "jpg", "jpeg"];
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;

export const REQUIRED: Record<string, string> = {
  name: "Enter your name.",
  company: "Enter your company name.",
  email: "Enter your email address.",
  phone: "Enter a phone number, including the country code.",
  country: "Enter your country.",
  product: "Choose a product type.",
  medium: "Tell us the medium or chemical to be handled.",
};

export function validateRfq(get: (k: string) => string, files: { name: string; size: number }[], consent: boolean) {
  const errors: Record<string, string> = {};
  for (const [k, msg] of Object.entries(REQUIRED)) if (!get(k).trim()) errors[k] = msg;
  const email = get("email").trim();
  if (email && !EMAIL_RE.test(email)) errors.email = "Enter an email address in the format name@company.com.";
  const phone = get("phone").trim();
  if (phone && (!PHONE_RE.test(phone) || !phone.startsWith("+"))) errors.phone = "Enter the phone number with the country code, for example +91 70216 50820.";
  const conc = get("concentration").trim();
  if (conc && (isNaN(Number(conc)) || Number(conc) < 0 || Number(conc) > 100)) errors.concentration = "Concentration must be a number between 0 and 100.";
  const temp = get("temperature").trim();
  if (temp && isNaN(Number(temp))) errors.temperature = "Operating temperature must be a number in °C.";
  const bad = files.filter((f) => !ALLOWED_EXT.includes((f.name.split(".").pop() || "").toLowerCase()));
  if (bad.length) errors.files = `These files are not an accepted type: ${bad.map((f) => f.name).join(", ")}. Use PDF, DWG, DXF, XLSX or JPG.`;
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL_BYTES) errors.files = `Attachments total ${(total / 1048576).toFixed(1)} MB. The limit is 25 MB.`;
  if (!consent) errors.consent = "Please confirm that we may use these details to respond to your enquiry.";
  return errors;
}
