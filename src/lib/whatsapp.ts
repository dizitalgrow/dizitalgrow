import { BUSINESS_PROFILE } from "@/lib/seo/business";

/** Opens a WhatsApp chat with DizitalGrow, with the first message typed if one is given. */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${BUSINESS_PROFILE.telephone.replace(/[^0-9]/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
