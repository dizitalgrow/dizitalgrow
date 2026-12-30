export type PageItem = number | "gap";

/** Reads a page number from the URL. Anything that is not a whole number above 0 means page 1. */
export function parsePage(value: string | string[] | undefined): number {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** Page numbers to show: first, last, and the current page with its neighbours. */
export function pageItems(current: number, total: number): PageItem[] {
  const wanted = [1, total];
  for (let page = current - 1; page <= current + 1; page++) wanted.push(page);
  const pages = [...new Set(wanted)].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);

  const items: PageItem[] = [];
  pages.forEach((page, index) => {
    const missing = index === 0 ? 0 : page - pages[index - 1] - 1;
    if (missing === 1) items.push(page - 1);
    else if (missing > 1) items.push("gap");
    items.push(page);
  });
  return items;
}
