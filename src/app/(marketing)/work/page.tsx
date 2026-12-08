import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/work";

export const metadata: Metadata = {
  title: "Concept Projects: How We Build | DizitalGrow",
  description:
    "Concept demonstrations of how DizitalGrow plans websites, web apps and conversion tracking. Example builds to show our approach, not client case studies.",
  alternates: {
    canonical: "https://dizitalgrow.in/work",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: "Concept Projects: How We Build | DizitalGrow",
    description:
      "Concept demonstrations of how DizitalGrow plans websites, web apps and conversion tracking.",
    url: "https://dizitalgrow.in/work",
    siteName: "DizitalGrow",
    locale: "en_IN",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Work" }], "/work")} />
      <Body />
    </>
  );
}
