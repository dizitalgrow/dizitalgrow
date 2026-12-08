import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/industries/index";

export const metadata: Metadata = {
  title: "Industry-Specific Digital Solutions | DizitalGrow",
  description:
    "Websites, ads and conversion tracking for healthcare, real estate, education, retail, manufacturing and professional services businesses in India.",
  alternates: {
    canonical: "https://dizitalgrow.in/industries",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: "Industry-Specific Digital Solutions | DizitalGrow",
    description:
      "Digital growth systems engineered for healthcare, real estate, education, retail, manufacturing, and professional services.",
    url: "https://dizitalgrow.in/industries",
    siteName: "DizitalGrow",
    locale: "en_IN",
    type: "website",
  },
};

export default function IndustriesDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries" }], "/industries")} />
      <Body />
    </>
  );
}
