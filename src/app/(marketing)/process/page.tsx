import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/process";

export const metadata: Metadata = {
  title: "Our 5-Stage Process — Discovery to Launch | DizitalGrow",
  description:
    "Explore how DizitalGrow delivers digital projects through five clear, predictable stages: Discovery, Strategy, Build, Testing, and Launch.",
  alternates: {
    canonical: "https://dizitalgrow.in/process",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Our 5-Stage Process — DizitalGrow",
    description:
      "Simple, transparent project delivery from discovery and architecture to launch and ongoing optimization.",
    url: "https://dizitalgrow.in/process",
    siteName: "DizitalGrow",
    type: "website",
  },
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our process" }], "/process")} />
      <Body />
    </>
  );
}
