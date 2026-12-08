import Link from "next/link";
import { getPostsInCategories } from "@/lib/sanity";

interface RelatedReadingProps {
  categories: string[];
  limit?: number;
  title?: string;
}

/**
 * "Guides on this topic": links from a marketing page to matching blog posts.
 * Renders nothing when no post matches.
 */
export async function RelatedReading({ categories, limit = 2, title = "Guides on this topic" }: RelatedReadingProps) {
  if (categories.length === 0) return null;
  const posts = await getPostsInCategories(categories, limit);
  if (posts.length === 0) return null;

  return (
    <>
      <h3 style={{ marginTop: 16 }}>{title}</h3>
      <div className="grid2">
        {posts.map((post) => (
          <Link
            key={post._id}
            className="card"
            href={`/blog/${post.slug.current}`}
            style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: "20px 24px" }}
          >
            <span style={{ font: "700 18px/1.3 var(--font-head)", color: "#0A0A0A" }}>{post.title}</span>
            <span className="mono" style={{ flex: "none" }}>
              Read →
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
