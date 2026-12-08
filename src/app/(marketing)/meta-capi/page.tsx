import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/meta-capi";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/meta-capi", {
    title: "Meta Conversions API (CAPI) Setup | DizitalGrow",
    description:
      "Learn how Meta Conversions API (CAPI) works alongside browser pixels with event deduplication to provide accurate conversion measurement and protected ad data.",
    path: "/meta-capi",
  });
}

export default function MetaCapiPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: "Meta Conversions API" }], "/meta-capi")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
