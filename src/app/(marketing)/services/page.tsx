import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/services/index";

export const metadata: Metadata = {
  title: "Web Development, Ads & SEO Services | DizitalGrow",
  description:
    "Explore DizitalGrow's 8 core capabilities across modern web development, high-intent Google & Meta advertising, and server-side conversion telemetry.",
  alternates: {
    canonical: "https://dizitalgrow.in/services",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Web Development, Ads & SEO Services | DizitalGrow",
    description:
      "Modern web engineering, customer acquisition advertising, and server-side conversion telemetry for growing businesses.",
    url: "https://dizitalgrow.in/services",
    siteName: "DizitalGrow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, Ads & SEO Services | DizitalGrow",
    description:
      "Modern web development, customer acquisition advertising, and server-side telemetry.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services" }], "/services")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
