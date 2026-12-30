import type { Metadata } from "next";
import { INDUSTRIES_DATA } from "@/constants/industries-data";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/industries/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/industries", {
    title: "Websites & Marketing by Industry",
    description:
      "Websites, ads and SEO planned around how your customers choose: healthcare, real estate, education, ecommerce, manufacturing and professional firms.",
    path: "/industries",
  });
}

export default function IndustriesDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries" }], "/industries")} />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Industries we work with",
          description:
            "Websites, ads and SEO planned around how your customers choose: healthcare, real estate, education, ecommerce, manufacturing and professional firms.",
          path: "/industries",
          items: Object.entries(INDUSTRIES_DATA).map(([slug, item]) => ({ name: item.title, path: `/industries/${slug}` })),
        })}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
