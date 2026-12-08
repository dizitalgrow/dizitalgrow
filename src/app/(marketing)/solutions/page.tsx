import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/solutions/index";

export const metadata: Metadata = {
  title: "Website & App Solutions by Business Type | DizitalGrow",
  description:
    "Tailored digital solutions categorized across personal authority, commercial customer acquisition, and custom software application development.",
  alternates: {
    canonical: "https://dizitalgrow.in/solutions",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: "Website & App Solutions by Business Type | DizitalGrow",
    description:
      "Explore tailored digital architecture: personal authority platforms, corporate websites, high-converting landing pages, custom web applications, and SaaS products.",
    url: "https://dizitalgrow.in/solutions",
    siteName: "DizitalGrow",
    locale: "en_IN",
    type: "website",
  },
};

export default function SolutionsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions" }], "/solutions")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
