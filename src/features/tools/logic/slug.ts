const STOP_WORDS = new Set(
  "a an and are as at be but by for if in into is it no not of on or such that the their then there these they this to was will with".split(" ")
);

export function generateSlug(input: string, { separator = "-", removeStopWords = false }: { separator?: "-" | "_"; removeStopWords?: boolean } = {}): string {
  const words = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // é becomes e
    .toLowerCase()
    .replace(/['’]|(?<=[a-z])\.(?=[a-z])/g, "") // don't becomes dont, Next.js becomes nextjs
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const kept = removeStopWords ? words.filter((word) => !STOP_WORDS.has(word)) : words;

  // A title made only of stop words keeps them: an empty address is worse.
  return (kept.length > 0 ? kept : words).join(separator);
}
