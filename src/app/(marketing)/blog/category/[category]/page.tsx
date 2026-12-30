import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { getBlogPosts, getAllCategories } from "@/lib/sanity";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCta, CategoryChips } from "@/components/blog/BlogBits";
import { categoryToSlug, slugToCategoryDisplayName } from "@/lib/editorial/category-utils";
import { relatedServicesForCategory } from "@/constants/blog-categories";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo/jsonld";

/** Short intro per category; anything not listed gets the generic line. */
const CATEGORY_LEADS: Record<string, string> = {
  "meta ads and conversions api tracking":
    "Run Facebook and Instagram ads with tracking you can trust. Start with the Pixel basics, then add server-side events.",
  "google ads": "Set up search campaigns, count calls, forms and WhatsApp clicks, and stop paying for the wrong searches.",
  "seo and ai search": "Show up on Google, Maps and AI answers when people search for what you sell.",
  "web development": "Choose the right platform, keep your site fast and safe, and turn visits into enquiries.",
  "mobile & web apps": "Decide between an app and a website, and plan software your customers or team will actually use.",
  "ai tools and automation for business": "Practical ways to save hours with AI tools, sheets and WhatsApp automation.",
  "ai & digital marketing": "Plain plans for growing a small business online, step by step.",
};

export const revalidate = 60; // Next.js ISR: Revalidate every 60 seconds

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((cat) => ({
    category: categoryToSlug(cat),
  }));
}

/** Categories whose name alone makes an unclear title. */
const CATEGORY_TITLES: Record<string, string> = {
  "career growth": "Resume, LinkedIn and Career Guides",
  "best agencies in india": "How to Choose an Agency in India: Guides",
};

/** Keep the title about 60 characters: drop "for Small Business" for long category names. */
function categoryTitle(name: string) {
  const own = CATEGORY_TITLES[name.trim().toLowerCase()];
  if (own) return own;
  const full = `${name} Guides for Small Business`;
  return full.length <= 45 ? full : `${name} Guides`;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const allCategories = await getAllCategories();
  const categoryName = slugToCategoryDisplayName(categorySlug, allCategories);
  const canonical = `https://dizitalgrow.in/blog/category/${categorySlug}`;

  return {
    title: categoryTitle(categoryName),
    description: `Practical guides on ${categoryName} for Indian small businesses, with sources cited in every post. From the DizitalGrow blog.`,
    alternates: {
      canonical,
    },
    openGraph: {
      images: DEFAULT_OG_IMAGES,
      locale: "en_IN",
      title: categoryTitle(categoryName),
      description: `Practical guides on ${categoryName} for Indian small businesses, with sources cited in every post.`,
      url: canonical,
      type: "website",
      siteName: "DizitalGrow",
    },
    twitter: {
      card: "summary_large_image",
      title: categoryTitle(categoryName),
      description: `Practical guides on ${categoryName} for Indian small businesses, with sources cited in every post.`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const allCategories = await getAllCategories();
  const categoryName = slugToCategoryDisplayName(categorySlug, allCategories);
  const match = allCategories.find((c) => categoryToSlug(c) === categorySlug);
  const posts = await getBlogPosts({ category: categoryName, limit: 30 });

  if (!match && posts.length === 0) {
    notFound();
  }

  const service = relatedServicesForCategory(categoryName)[0];
  const lead =
    CATEGORY_LEADS[categoryName.trim().toLowerCase()] ??
    `Practical guides on ${categoryName} for Indian small businesses, with sources cited in every post.`;
  const path = `/blog/category/${categorySlug}`;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }, { name: categoryName }], path)} />
      <JsonLd
        data={collectionPageJsonLd({
          name: categoryTitle(categoryName),
          description: lead,
          path,
          items: posts.flatMap((post) => (post.slug?.current ? [{ name: post.title, path: `/blog/${post.slug.current}` }] : [])),
        })}
      />
      <section className="wrap stack g3 sx-top blog-top">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {categoryName}
          </span>
        </nav>
        <h1>
          {categoryName} <span className="hl">guides</span>
        </h1>
        <p className="lead">{lead}</p>
      </section>

      <section className="sec sand">
        <div className="wrap stack g4">
          <h2>
            {posts.length} {posts.length === 1 ? "guide" : "guides"} to read
          </h2>
          {posts.length > 0 ? (
            <div className="grid3">
              {posts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <p className="muted">New guides on this topic are on the way.</p>
          )}
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2" style={{ alignItems: "start" }}>
          <div className="stack g3">
            <h2>Browse other topics</h2>
            <CategoryChips categories={allCategories.filter((c) => c !== match)} current={match} />
          </div>
          <Link className="card" href={service?.href ?? "/services"} style={{ background: "#D5FF40" }}>
            <p className="mono">Service</p>
            <h3>{service ? `Want help with ${service.label.toLowerCase()}?` : "Want us to do it for you?"}</h3>
            <p style={{ fontSize: 15, color: "#050505" }}>
              {service?.description ?? "Tell us your goal and we will suggest the one service that moves it most."}
            </p>
            <span className="more">{service ? `${service.label} →` : "See our services →"}</span>
          </Link>
        </div>
      </section>

      <BlogCta />
    </>
  );
}
