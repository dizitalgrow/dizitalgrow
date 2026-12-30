interface UtmParameters {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
  term?: string;
}

/** Lowercase with hyphens, because GA4 counts "Email" and "email" as two sources. */
const tidy = (value: string) => value.trim().toLowerCase().replace(/\s+/g, "-");

/** Null when the address isn't a web page. An empty field also clears an old tag from the pasted link. */
export function buildUtmUrl(baseUrl: string, params: UtmParameters): string | null {
  const typed = baseUrl.trim();
  if (!typed || /\s/.test(typed)) return null;

  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(typed) ? typed : `https://${typed}`);
    if (!/^https?:$/.test(url.protocol) || !/\.|^localhost$/.test(url.hostname)) return null;
    for (const key of ["source", "medium", "campaign", "term", "content"] as const) {
      const value = tidy(params[key] ?? "");
      if (value) url.searchParams.set(`utm_${key}`, value);
      else url.searchParams.delete(`utm_${key}`);
    }
    return url.toString();
  } catch {
    return null;
  }
}
