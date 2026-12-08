/**
 * Category utility functions for clean URLs and consistent matching
 */

export function categoryToSlug(category: string): string {
  if (!category) return "general";
  return category
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function slugToCategoryDisplayName(slug: string, existingCategories: string[] = []): string {
  if (!slug) return "All Articles";

  // Check if there is an exact match in existing categories
  const match = existingCategories.find((cat) => categoryToSlug(cat) === slug.toLowerCase());
  if (match) return match;

  // Otherwise format from slug
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
    .replace(/\bAnd\b/g, "&");
}

/**
 * De-duplicate categories that differ only by case or spacing
 * ("Meta ads and Conversions API tracking" vs "Meta Ads and Conversions API Tracking").
 * Prefers the spelling from the given canonical list (the fixed category list).
 */
export function normalizeCategories(categories: unknown[], canonical: readonly string[]): string[] {
  const bySlug = new Map<string, string>();
  for (const raw of categories) {
    if (typeof raw !== "string" || !raw.trim()) continue;
    const name = raw.trim();
    const slug = categoryToSlug(name);
    const preferred = canonical.find((c) => categoryToSlug(c) === slug);
    if (preferred) bySlug.set(slug, preferred);
    else if (!bySlug.has(slug)) bySlug.set(slug, name);
  }
  return [...bySlug.values()];
}

/** Display name for a post's category, using the fixed list's spelling when it matches. */
export function canonicalCategoryName(category: string | undefined, canonical: readonly string[]): string | undefined {
  if (!category) return category;
  const slug = categoryToSlug(category);
  return canonical.find((c) => categoryToSlug(c) === slug) ?? category.trim();
}
