import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPostsInCategories } from "@/lib/sanity";

interface RelatedReadingProps {
  categories: string[];
  limit?: number;
  className?: string;
}

/**
 * "Related reading" links from a marketing page to matching blog posts.
 * Renders nothing when no post matches.
 */
export async function RelatedReading({ categories, limit = 2, className = "" }: RelatedReadingProps) {
  const posts = await getPostsInCategories(categories, limit);
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="related-reading-heading" className={`space-y-4 ${className}`}>
      <h2
        id="related-reading-heading"
        className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#D5FF40]"
      >
        {"// Related reading"}
      </h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post._id}>
            <Link
              href={`/blog/${post.slug.current}`}
              className="group flex h-full min-h-[44px] flex-col gap-2 border border-[rgba(213,255,64,0.15)] bg-[#0A0A0A] p-5 rounded-[2px] hover:border-[#D5FF40] transition-colors focus-cyber"
            >
              <span className="font-display text-sm sm:text-base font-bold text-white group-hover:text-[#D5FF40] inline-flex items-start gap-1.5">
                {post.title}
                <ArrowUpRight className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              </span>
              {post.excerpt && (
                <span className="text-xs text-[#B0B0B0] leading-relaxed line-clamp-2">{post.excerpt}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
