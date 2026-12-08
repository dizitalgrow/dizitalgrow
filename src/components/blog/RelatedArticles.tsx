import Link from "next/link";
import { BlogCard } from "./BlogCard";
import { blogCategoryName } from "@/constants/blog-categories";
import { categoryToSlug } from "@/lib/editorial/category-utils";
import type { SanityPost } from "@/lib/sanity";

interface RelatedArticlesProps {
  articles: SanityPost[];
  currentCategory?: string;
}

/** "Related articles and growth guides" section after a post. */
export function RelatedArticles({ articles, currentCategory }: RelatedArticlesProps) {
  if (!articles || articles.length === 0) return null;
  const categoryName = blogCategoryName(currentCategory);

  return (
    <section className="sec sand">
      <div className="wrap stack g4">
        <div className="row g3" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="stack g1">
            <h2 className="no-label">Related articles and growth guides</h2>
            <p className="muted">More guides in this topic cluster.</p>
          </div>
          {currentCategory && categoryName && (
            <Link className="btn sm" href={`/blog/category/${categoryToSlug(currentCategory)}`}>
              All {categoryName} guides →
            </Link>
          )}
        </div>
        <div className="grid3">
          {articles.map((article) => (
            <BlogCard key={article._id} post={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
