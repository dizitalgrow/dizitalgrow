import type { Metadata } from "next";
import { SERVICE_DETAIL_PAGES } from "@/constants/site-data";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, collectionPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/services/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/services", {
    title: "Web Development, Ads & SEO Services | DizitalGrow",
    description:
      "Explore DizitalGrow's 8 core capabilities across modern web development, high-intent Google & Meta advertising, and server-side conversion telemetry.",
    path: "/services",
  });
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services" }], "/services")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Services",
          description:
            "Explore DizitalGrow's 8 core capabilities across modern web development, high-intent Google & Meta advertising, and server-side conversion telemetry.",
          path: "/services",
          items: Object.entries(SERVICE_DETAIL_PAGES).map(([slug, item]) => ({ name: item.title, path: `/services/${slug}` })),
        })}
      />
      <Body />
    </>
  );
}
