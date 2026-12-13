export const PRIMARY_PHONE = {
  display: "+91 70127 61588",
  e164: "+917012761588",
  digits: "917012761588",
  telHref: "tel:+917012761588",
} as const;

export const SECONDARY_PHONE = {
  display: "+91 99477 53154",
  e164: "+919947753154",
  digits: "919947753154",
  telHref: "tel:+919947753154",
} as const;

/** Builds a WhatsApp click-to-chat URL for the primary business number. */
export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${PRIMARY_PHONE.digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
