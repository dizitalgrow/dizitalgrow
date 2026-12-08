import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/meta-capi";

export const metadata: Metadata = {
  title: "Meta Conversions API (CAPI) Setup | DizitalGrow",
  description:
    "Learn how Meta Conversions API (CAPI) works alongside browser pixels with event deduplication to provide accurate conversion measurement and protected ad data.",
  alternates: {
    canonical: "https://dizitalgrow.in/meta-capi",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Server-Side Meta Conversions API (CAPI) Setup — DizitalGrow",
    description:
      "Visual explanation of browser pixel and server event deduplication for accurate advertising measurement.",
    url: "https://dizitalgrow.in/meta-capi",
    siteName: "DizitalGrow",
    type: "website",
  },
};

export default function MetaCapiPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: "Meta Conversions API" }], "/meta-capi")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
