import Link from "next/link";
import Image from "next/image";
import { urlFor, type SanityPost } from "@/lib/sanity";
import { blogCategoryName } from "@/constants/blog-categories";

interface BlogCardProps {
  post: SanityPost;
  /** Load the image eagerly (first row above the fold). */
  priority?: boolean;
}

/**
 * Compact blog card: image, category chip, title (2 lines) and description
 * (3 lines) with an ellipsis. The full text sits in the tooltip.
 */
export function BlogCard({ post, priority = false }: BlogCardProps) {
  const slug = post.slug?.current;
  if (!slug) return null;

  const category = blogCategoryName(post.category);
  const hasImage = Boolean(
    post.featuredImage &&
      (post.featuredImage.asset?._ref || post.featuredImage.asset?._id || post.featuredImage.asset?.url)
  );
  const imageUrl = hasImage
    ? urlFor(post.featuredImage!).width(800).fit("max").auto("format").url()
    : null;

  return (
    <Link className="card pc" href={`/blog/${slug}`}>
      <div className="pcw">
        {imageUrl ? (
          <Image
            className="pci"
            src={imageUrl}
            alt={post.featuredImage?.alt || post.title}
            width={800}
            height={450}
            unoptimized
            priority={priority}
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
            // Featured images are 16:9 diagrams; show the whole graphic, never crop
            // (no hover zoom either, it would clip the first and last step).
            style={{ aspectRatio: "16 / 9", objectFit: "contain", transform: "none" }}
          />
        ) : (
          <div className="pci" aria-hidden="true" style={{ display: "grid", placeItems: "center" }}>
            <span className="mono" style={{ color: "#D5FF40" }}>
              {category || "Guide"}
            </span>
          </div>
        )}
      </div>
      <div className="pcb">
        {category && <span className="chip">{category}</span>}
        <h3 className="clamp2" title={post.title}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="muted clamp3" title={post.excerpt}>
            {post.excerpt}
          </p>
        )}
        <div className="row g2 pcf">
          <span className="mono muted">{post.readingTime ? `${post.readingTime} min read` : "Guide"}</span>
          <span className="more" style={{ padding: 0 }}>
            Read →
          </span>
        </div>
      </div>
    </Link>
  );
}
