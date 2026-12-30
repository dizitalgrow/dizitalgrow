import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { getBlogPosts, getBlogPostsCount, getAllCategories } from "@/lib/sanity";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCta, CategoryChips, FeaturedPost } from "@/components/blog/BlogBits";
import { Pagination } from "@/components/blog/Pagination";
import { parsePage } from "@/lib/pagination";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 60; // Next.js ISR: Revalidate every 60 seconds

/** Cards per page. Page 1 also shows one featured guide above the cards. */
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
  const currentPage = parsePage(resolvedParams.page);
  const baseMeta = await getDynamicPageSeo("/blog", {
    title: "Small Business Marketing & Web Guides",
    description:
      "Plain guides for Indian small businesses on websites, Google Ads, Meta Ads, SEO, AI search and tracking. Every post cites its sources.",
    path: "/blog",
  });

  if (currentPage > 1) {
    return {
      ...baseMeta,
      title: `Small Business Marketing & Web Guides — Page ${currentPage}`,
      alternates: { canonical: `https://dizitalgrow.in/blog?page=${currentPage}` },
    };
  }

  return baseMeta;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const currentPage = parsePage(resolvedParams.page);
  const offset = currentPage === 1 ? 0 : (currentPage - 1) * POSTS_PER_PAGE + 1;
  const limit = currentPage === 1 ? POSTS_PER_PAGE + 1 : POSTS_PER_PAGE;

  const [posts, totalPosts, categories] = await Promise.all([
    getBlogPosts({ limit, offset }),
    getBlogPostsCount(),
    getAllCategories(),
  ]);

  const totalPages = Math.max(1, Math.ceil((totalPosts - 1) / POSTS_PER_PAGE));
  // A count of 0 means Sanity could not be reached, so only a known count can rule a page out.
  if (totalPosts > 0 && currentPage > totalPages) notFound();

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
      <section className="wrap stack g3 sx-top blog-top">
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

      <section className="sec sm sand" id="guides">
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
          <Pagination current={currentPage} total={totalPages} />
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
