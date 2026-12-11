import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/sanity";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeAiFaqJsonLd } from "@/components/seo/DynamicJsonLd";
import { BlogCard } from "@/components/blog/BlogCard";
import { websiteJsonLd } from "@/lib/seo/jsonld";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import HomeBody from "@/content/home";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/", {
    title: "Web Development & Digital Marketing Agency | DizitalGrow",
    description:
      "Websites, web apps, Meta Ads, Google Ads, SEO and server-side conversion tracking for growing Indian businesses. Every lead measured, not guessed.",
    path: "/",
  });
}

export const revalidate = 60; // Next.js ISR: Revalidate homepage every 60 seconds

export default async function HomePage() {
  const posts = await getBlogPosts({ limit: 3 });

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <HomeAiFaqJsonLd />
      <HomeBody
        posts={
          posts.length > 0 ? (
            <div className="grid3">
              {posts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          ) : null
        }
      />
    </>
  );
}
