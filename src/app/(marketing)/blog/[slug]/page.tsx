import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getBlogPostBySlug, getRelatedPosts, isRealAuthor, urlFor } from "@/lib/sanity";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuthorBox, AuthorByline } from "@/components/blog/AuthorBox";
import { RelatedService } from "@/components/blog/RelatedService";
import { blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import { DEFAULT_OG_IMAGES, SITE_LOCALE, SITE_URL } from "@/lib/seo/site";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { SocialShareButtons } from "@/components/blog/SocialShareButtons";
import { TableOfContents, type TocItem } from "@/components/blog/TableOfContents";
import { QuickAnswer } from "@/components/blog/QuickAnswer";
import { GooglePreferredSourceLink, GooglePreferredSources } from "@/components/blog/GooglePreferredSources";
import { CitationsList } from "@/components/blog/CitationsList";
import { InternalLinksPillars } from "@/components/blog/InternalLinksPillars";
import { EditorialCTA } from "@/components/blog/EditorialCTA";
import { FAQSection } from "@/components/blog/FAQSection";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { extractTocFromBlocks } from "@/lib/editorial/heading-utils";
import { categoryToSlug } from "@/lib/editorial/category-utils";
import { blogCategoryName } from "@/constants/blog-categories";

export const revalidate = 60; // Next.js ISR: Revalidate every 60 seconds

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Generate comprehensive SEO metadata dynamically from Sanity post fields
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | DizitalGrow",
      description: "The requested article could not be found.",
    };
  }

  const rawTitle = post.seoTitle || post.title;
  const title = rawTitle.replace(/\s*\|\s*DizitalGrow\s*$/i, "").trim();
  const authorName = isRealAuthor(post.authorProfile) ? post.authorProfile.name : "DizitalGrow";
  const description =
    post.metaDescription ||
    post.excerpt ||
    "Practical digital growth, development, advertising, and tracking insights from DizitalGrow.";
  const canonical = post.canonicalUrl || `https://dizitalgrow.in/blog/${post.slug.current}`;

  // Image resolution priority: socialImage -> featuredImage -> fallback icon
  const ogImageSource = post.socialImage || post.featuredImage;
  const ogImageUrl =
    ogImageSource &&
    (ogImageSource.asset?._ref ||
      ogImageSource.asset?._id ||
      ogImageSource.asset?.url)
      ? urlFor(ogImageSource).width(1200).height(630).fit("crop").auto("format").url()
      : null; // falls back to the generated app/opengraph-image

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: post.hideFromSearchEngines
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
        },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      siteName: "DizitalGrow",
      locale: SITE_LOCALE,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [authorName],
      section: blogCategoryName(post.category) || "Digital Growth",
      tags: post.tags,
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                width: 1200,
                height: 630,
                alt: post.featuredImage?.alt || post.title,
              },
            ],
          }
        : { images: DEFAULT_OG_IMAGES }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  // Return proper 404 for missing or unpublished articles
  if (!post) {
    notFound();
  }

  const articleUrl = post.canonicalUrl || `https://dizitalgrow.in/blog/${post.slug.current}`;
  const categorySlug = post.category ? categoryToSlug(post.category) : "";
  const categoryName = blogCategoryName(post.category);
  const author = post.authorProfile;
  const hasRealAuthor = isRealAuthor(author);

  // Fetch related articles (use manual overrides if available, otherwise fetch dynamically)
  const relatedPosts =
    post.relatedArticles && post.relatedArticles.length > 0
      ? post.relatedArticles
      : await getRelatedPosts(post.slug.current, post.category, post.tags, 3);

  // "In this guide": the post's H2 headings, plus sources and FAQ when present.
  // Shown on every post (the design calls for it); every post currently has
  // tableOfContentsEnabled set to false in Sanity, so the flag is not used here.
  const hasSources = Boolean(post.references && post.references.length > 0);
  const hasFaqs = Boolean(post.faqItems && post.faqItems.length > 0);
  const tocItems: TocItem[] = [
    ...extractTocFromBlocks(post.body).filter((item) => item.level === 2),
    ...(hasSources ? [{ id: "sources", text: "Sources", level: 2 }] : []),
    ...(hasFaqs ? [{ id: "faq", text: "FAQ", level: 2 }] : []),
  ];

  const formattedPublishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : null;

  // Show "Updated" only when it differs from the publish day
  const formattedUpdatedDate =
    post.updatedAt &&
    (!post.publishedAt ||
      new Date(post.updatedAt).toDateString() !== new Date(post.publishedAt).toDateString())
      ? new Date(post.updatedAt).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "Asia/Kolkata",
        })
      : null;

  const featuredImageUrl =
    post.featuredImage &&
    (post.featuredImage.asset?._ref ||
      post.featuredImage.asset?._id ||
      post.featuredImage.asset?.url)
      ? urlFor(post.featuredImage).width(1200).height(675).auto("format").url()
      : null;

  const authorPhotoUrl =
    hasRealAuthor && (author.photo?.asset?._ref || author.photo?.asset?._id || author.photo?.asset?.url)
      ? urlFor(author.photo!).width(400).height(400).fit("crop").auto("format").url()
      : undefined;

  const blogPostingSchema = blogPostingJsonLd({
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug.current}`,
    image: featuredImageUrl || `${SITE_URL}/opengraph-image`,
    datePublished: post.publishedAt || post._createdAt,
    dateModified: post.updatedAt || post._updatedAt,
    author: hasRealAuthor
      ? {
          name: author.name,
          isPerson: true,
          jobTitle: author.designation,
          image: authorPhotoUrl,
          url: author.linkedinUrl || author.websiteUrl,
          sameAs: [author.linkedinUrl, author.websiteUrl].filter((u): u is string => Boolean(u)),
        }
      : { name: "DizitalGrow", isPerson: false },
    section: categoryName,
    keywords: [post.primaryKeyword, ...(post.secondaryKeywords || [])].filter((k): k is string => Boolean(k)),
  });

  const breadcrumbSchema = breadcrumbJsonLd(
    [
      { name: "Blog", path: "/blog" },
      ...(categoryName ? [{ name: categoryName, path: `/blog/category/${categorySlug}` }] : []),
      { name: post.title },
    ],
    `/blog/${post.slug.current}`
  );

  // Only FAQs rendered on this page (the faqItems section)
  const faqSchema = faqPageJsonLd(post.faqItems);

  return (
    <>
      <ReadingProgress />
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <article>
        <header className="wrap stack g3 art-head">
          <div className="row g3" style={{ justifyContent: "space-between" }}>
            <nav aria-label="Breadcrumb" className="crumb mono">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog">Blog</Link>
              {categoryName && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/blog/category/${categorySlug}`}>{categoryName}</Link>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="clamp2" style={{ color: "#0A0A0A", maxWidth: 420 }}>
                {post.title}
              </span>
            </nav>
            <Link className="mono" href="/blog" style={{ textDecoration: "none" }}>
              ← Back to articles
            </Link>
          </div>

          <div className="row g2">
            {categoryName && (
              <Link className="chip l" href={`/blog/category/${categorySlug}`}>
                {categoryName}
              </Link>
            )}
            {post.readingTime && <span className="mono muted">{post.readingTime} min read</span>}
            {formattedPublishedDate && (
              <span className="mono muted">
                Published <time dateTime={post.publishedAt}>{formattedPublishedDate}</time>
              </span>
            )}
            {formattedUpdatedDate && (
              <span className="mono muted">
                Updated <time dateTime={post.updatedAt}>{formattedUpdatedDate}</time>
              </span>
            )}
          </div>

          <h1>{post.title}</h1>
          {post.excerpt && (
            <p className="lead" style={{ maxWidth: 780 }}>
              {post.excerpt}
            </p>
          )}

          <div className="row g3 art-meta">
            <AuthorByline author={author} fallbackName={post.author} />
            <div className="row g2">
              <span className="mono muted">Share this guide</span>
              <SocialShareButtons url={articleUrl} title={post.title} />
            </div>
          </div>

          <GooglePreferredSources />
        </header>

        {featuredImageUrl && (
          <div className="wrap">
            <figure className="art-fig">
              <div className="frame">
                <Image
                  src={featuredImageUrl}
                  alt={post.featuredImage?.alt || post.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1200px"
                />
              </div>
              {post.featuredImage?.caption && (
                <figcaption className="muted">{post.featuredImage.caption}</figcaption>
              )}
            </figure>
          </div>
        )}

        <div className="wrap art-grid">
          <aside className="art-side" aria-label="Contents and sharing">
            <TableOfContents items={tocItems} />
            <div className="stack g2">
              <p className="mono">Share</p>
              <SocialShareButtons url={articleUrl} title={post.title} variant="column" />
            </div>
          </aside>

          <div className="art-main">
            <TableOfContents items={tocItems} variant="mobile" />
            <div className="prose">
              <QuickAnswer data={post.quickAnswer} keyTakeaways={post.keyTakeaways} />
              <PortableTextRenderer value={post.body} />

              {post.tags && post.tags.length > 0 && (
                <div className="row g1" style={{ margin: "32px 0 0" }} aria-label="Topics">
                  {post.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <RelatedService category={post.category} />
              <AuthorBox author={author} fallbackName={post.author} />
              <CitationsList references={post.references} id="sources" />
              {hasFaqs && <FAQSection items={post.faqItems} id="faq" />}
            </div>
          </div>

          <aside className="art-side r" aria-label="Share and follow">
            <div className="side-box">
              <p className="mono">Share and follow</p>
              <p className="t">Share this guide</p>
              <SocialShareButtons url={articleUrl} title={post.title} variant="column" />
              <p className="t" style={{ borderTop: "1px solid #E4E4E7", paddingTop: 12 }}>
                Google Search preference
              </p>
              <GooglePreferredSourceLink />
              <p className="muted" style={{ fontSize: 12 }}>
                Add DizitalGrow to your Google Search preferences to see our guides first.
              </p>
            </div>
            <div className="side-box lime">
              <p style={{ font: "700 17px var(--font-head)", color: "#0A0A0A" }}>Need help with your website or ads?</p>
              <p style={{ fontSize: 14 }}>Talk to us about builds, server-side tracking or ad campaigns.</p>
              <Link className="btn sm" href="/contact" style={{ width: "fit-content" }}>
                Discuss your project
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <InternalLinksPillars category={post.category} tags={post.tags} />

      <section className="sec sm">
        <div className="wrap stack g4">
          <EditorialCTA variant="bottom" config={post.ctaConfiguration}>
            <SocialShareButtons url={articleUrl} title={post.title} />
          </EditorialCTA>
          <GooglePreferredSources />
        </div>
      </section>

      <RelatedArticles articles={relatedPosts} currentCategory={post.category} />
    </>
  );
}
