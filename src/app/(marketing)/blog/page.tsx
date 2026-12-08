import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { getBlogPosts, getBlogPostsCount, getAllCategories } from "@/lib/sanity";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCta, CategoryChips, FeaturedPost } from "@/components/blog/BlogBits";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 60; // Next.js ISR: Revalidate every 60 seconds

const POSTS_PER_PAGE = 12;

interface BlogPageProps {
  searchParams?: Promise<{
    page?: string;
    category?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const resolvedParams = searchParams ? await searchParams : {};
  const currentPage = Number(resolvedParams.page) || 1;
  const canonical =
    currentPage > 1
      ? `https://dizitalgrow.in/blog?page=${currentPage}`
      : "https://dizitalgrow.in/blog";

  return {
    title:
      currentPage > 1
        ? `Blog & Digital Growth Articles — Page ${currentPage} | DizitalGrow`
        : "Blog & Digital Growth Articles | DizitalGrow",
    description:
      "Practical articles, frameworks, and tracking tutorials on website development, web apps, Google Ads, Meta Ads, GA4, and Meta Conversions API (CAPI).",
    alternates: {
      canonical,
    },
    openGraph: {
      images: DEFAULT_OG_IMAGES,
      title: "Blog & Digital Growth Articles | DizitalGrow",
      description:
        "Practical articles and insights on website development, web applications, Google Ads, Meta Ads, GA4 analytics, and Meta Conversions API (CAPI).",
      url: canonical,
      type: "website",
      siteName: "DizitalGrow",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: "Blog & Digital Growth Articles | DizitalGrow",
      description:
        "Practical articles and insights on website development, web applications, Google Ads, Meta Ads, GA4 analytics, and Meta Conversions API (CAPI).",
    },
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);
  const offset = (currentPage - 1) * POSTS_PER_PAGE;

  const [posts, totalPosts, categories] = await Promise.all([
    getBlogPosts({ limit: POSTS_PER_PAGE, offset }),
    getBlogPostsCount(),
    getAllCategories(),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));
  const featured = currentPage === 1 ? posts.find((p) => p.featured) || posts[0] : null;
  const listing = posts.filter((p) => p._id !== featured?._id);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "DizitalGrow blog: guides for small businesses",
    description: "Step-by-step guides on websites, ads, SEO and tracking for Indian small businesses.",
    url: "https://dizitalgrow.in/blog",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, idx) => ({
        "@type": "ListItem",
        position: offset + idx + 1,
        url: `https://dizitalgrow.in/blog/${post.slug.current}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog" }], "/blog")} />
      <section className="wrap stack g3" style={{ paddingTop: 56 }}>
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            Blog
          </span>
        </nav>
        <h1>
          Guides for small businesses getting customers <span className="hl">online</span>
        </h1>
        <p className="lead">
          Step-by-step help with websites, ads, SEO and tracking, written for Indian small businesses. Every guide links to
          its sources.
        </p>
        <CategoryChips categories={categories} />
      </section>

      {featured && (
        <section className="wrap" style={{ paddingBottom: 64 }}>
          <FeaturedPost post={featured} />
        </section>
      )}

      <section className="sec sm sand">
        <div className="wrap stack g4">
          <h2>{currentPage > 1 ? `All guides, page ${currentPage}` : "Latest guides"}</h2>
          {listing.length > 0 ? (
            <div className="grid3">
              {listing.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <p className="muted">New guides are on the way. Check back soon.</p>
          )}
          {totalPages > 1 && (
            <nav aria-label="Blog pages" className="row g2" style={{ justifyContent: "center" }}>
              {currentPage > 1 && (
                <Link className="btn" href={currentPage === 2 ? "/blog" : `/blog?page=${currentPage - 1}`}>
                  Newer guides
                </Link>
              )}
              {currentPage < totalPages && (
                <Link className="btn" href={`/blog?page=${currentPage + 1}`}>
                  Load more guides
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="stack g2">
            <h2>How we research each guide</h2>
            <p className="muted">
              Every guide starts from official documentation from Google, Meta and others, and is checked by someone who
              does this work every day.
            </p>
          </div>
          <Link className="btn" href="/blog/editorial-policy" style={{ width: "fit-content" }}>
            Read our editorial policy →
          </Link>
        </div>
      </section>

      <BlogCta />
    </>
  );
}
