/** Digits only, with the country code added to a plain 10-digit Indian mobile number. */
export function normalizeWhatsAppNumber(input: string): string | null {
  let digits = input.replace(/\D/g, "").replace(/^0+/, "");
  if (/^[6-9]\d{9}$/.test(digits) && !input.trim().startsWith("+")) digits = `91${digits}`;
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export function buildWhatsAppLink(number: string, message: string): string | null {
  const digits = normalizeWhatsAppNumber(number);
  if (!digits) return null;
  const text = message.trim();
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const WORDS_PER_MINUTE = 200;

export function countText(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return {
    words,
    characters: Array.from(text).length,
    charactersNoSpaces: Array.from(text.replace(/\s/g, "")).length,
    // "।" ends a sentence in Hindi and several other Indian languages.
    sentences: text.split(/[.!?।]+(?:\s|$)/).filter((part) => part.trim()).length,
    paragraphs: text.split(/\n\s*\n/).filter((part) => part.trim()).length,
    readingSeconds: Math.round((words / WORDS_PER_MINUTE) * 60),
  };
}
