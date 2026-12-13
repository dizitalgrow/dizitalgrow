import Link from "next/link";
import Image from "next/image";
import { isRealAuthor, urlFor, type SanityPost } from "@/lib/sanity";
import { blogCategoryName } from "@/constants/blog-categories";
import { categoryToSlug } from "@/lib/editorial/category-utils";
import { BUSINESS_PROFILE } from "@/lib/seo/business";

/** Category chips: "All" plus one per category. */
export function CategoryChips({ categories, current }: { categories: string[]; current?: string }) {
  return (
    <nav aria-label="Blog categories" className="row g1">
      <Link className={`chip${current ? "" : " l"}`} href="/blog" aria-current={current ? undefined : "page"}>
        All
      </Link>
      {categories.map((category) => {
        const isCurrent = current === category;
        return (
          <Link
            key={category}
            className={`chip${isCurrent ? " l" : ""}`}
            href={`/blog/category/${categoryToSlug(category)}`}
            aria-current={isCurrent ? "page" : undefined}
          >
            {category}
          </Link>
        );
      })}
    </nav>
  );
}

/** Wide featured-guide card at the top of the blog. */
export function FeaturedPost({ post }: { post: SanityPost }) {
  const category = blogCategoryName(post.category);
  const author = isRealAuthor(post.authorProfile) ? post.authorProfile.name : post.author || "DizitalGrow Editorial";
  const imageUrl = post.featuredImage?.asset
    ? urlFor(post.featuredImage).width(1200).fit("max").auto("format").url()
    : null;

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="card"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
        padding: 0,
        gap: 0,
        overflow: "hidden",
        color: "#3F3F46",
      }}
    >
      <div
        style={{
          borderRight: "1px solid #E4E4E7",
          background: "#0A0A0A",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.featuredImage?.alt || post.title}
            width={1200}
            height={675}
            unoptimized
            priority
            // 16:9 diagram: show it whole, centred on the dark panel, never cropped.
            style={{ display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "contain" }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{ aspectRatio: "4 / 3", display: "flex", alignItems: "flex-end", padding: 20 }}
          >
            <span style={{ font: "700 20px/1.15 var(--font-head)", color: "#D5FF40", maxWidth: "85%" }}>{post.title}</span>
          </div>
        )}
      </div>
      <div className="stack g3" style={{ padding: "clamp(24px,4vw,40px)" }}>
        <span className="tag">Featured guide</span>
        {category && (
          <span className="chip" style={{ width: "fit-content" }}>
            {category}
          </span>
        )}
        <h2 className="no-label" style={{ fontSize: "clamp(26px,2.6vw,34px)" }}>
          {post.title}
        </h2>
        {post.excerpt && <p className="muted">{post.excerpt}</p>}
        <div className="row g2">
          {post.readingTime ? <span className="mono muted">{post.readingTime} min read</span> : null}
          <span className="mono muted">By {author}</span>
        </div>
      </div>
    </Link>
  );
}

/** Closing call to action used on blog pages. */
export function BlogCta() {
  const whatsapp = `https://wa.me/${BUSINESS_PROFILE.telephone.replace(/[^0-9]/g, "")}`;
  return (
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>Rather have us do it?</h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          If a guide shows a job you would rather hand over, tell us. We will tell you what it takes.
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: 8 }}>
          <Link className="btn p" href="/contact">
            Discuss your project
          </Link>
          <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
