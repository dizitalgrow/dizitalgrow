import Link from "next/link";
import { pageItems } from "@/lib/pagination";

const pageHref = (page: number) => (page === 1 ? "/blog#guides" : `/blog?page=${page}#guides`);

/** Numbered pages for the blog list. The numbers come from how many posts are published in Sanity. */
export function Pagination({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null;

  return (
    <nav aria-label="Blog pages" className="pages">
      {current > 1 && (
        <Link className="pg" href={pageHref(current - 1)} rel="prev">
          Previous
        </Link>
      )}
      <ol>
        {pageItems(current, total).map((item, index) => (
          <li key={item === "gap" ? `gap-${index}` : item}>
            {item === "gap" ? (
              <span className="pg-gap" aria-hidden="true">
                …
              </span>
            ) : (
              <Link
                className="pg"
                href={pageHref(item)}
                aria-label={`Page ${item}`}
                aria-current={item === current ? "page" : undefined}
              >
                {item}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {current < total && (
        <Link className="pg" href={pageHref(current + 1)} rel="next">
          Next
        </Link>
      )}
    </nav>
  );
}
