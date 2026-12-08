import type { ArticleReference } from "@/lib/sanity";

interface CitationsListProps {
  references?: ArticleReference[];
  id?: string;
}

function hostOf(url: string) {
  try {
    const { hostname, pathname } = new URL(url);
    const path = pathname === "/" ? "" : pathname.replace(/\/$/, "");
    return `${hostname.replace(/^www\./, "")}${path}`;
  } catch {
    return url;
  }
}

/** "Verified sources and references" list at the end of a post. */
export function CitationsList({ references, id = "sources" }: CitationsListProps) {
  if (!references || references.length === 0) return null;

  return (
    <>
      <h2 id={id}>Verified sources and references ({references.length})</h2>
      <p className="muted" style={{ fontSize: 15 }}>
        Our editorial standards require official documentation and primary industry sources.
      </p>
      <ol className="srcs">
        {references.map((ref, index) => (
          <li key={ref._key || index}>
            <span>
              <strong>{index + 1}.</strong> {ref.title}
              {ref.publisher && <> ({ref.publisher})</>}{" "}
              {ref.url && <span className="mono muted">{hostOf(ref.url)}</span>}
              {ref.accessDate && <span className="mono muted"> · Accessed {ref.accessDate}</span>}
            </span>
            {ref.url && (
              <a href={ref.url} className="mono" target="_blank" rel="noopener noreferrer">
                View source ↗
              </a>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
