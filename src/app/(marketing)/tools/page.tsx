import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/tools/index";

export const metadata: Metadata = {
  title: "Free Online Tools: GST, SEO, Career & More | DizitalGrow",
  description:
    "Explore 24+ free browser-based tools for freelancers, marketers, creators, and developers. No login, zero ads, no server data collection. 100% free.",
  alternates: {
    canonical: "https://dizitalgrow.in/tools",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Free Online Tools Directory | DizitalGrow",
    description:
      "24 free client-side calculators, generators, and developer utilities. Fast, privacy-safe, and 100% free.",
    url: "https://dizitalgrow.in/tools",
    siteName: "DizitalGrow",
    type: "website",
  },
};

export default function ToolsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Free tools" }], "/tools")} />
      <Body />
    </>
  );
}
