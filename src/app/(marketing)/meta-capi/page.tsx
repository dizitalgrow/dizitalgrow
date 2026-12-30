import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/meta-capi";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/meta-capi", {
    title: "Meta Conversions API (CAPI) Setup | DizitalGrow",
    description:
      "We set up the Meta Conversions API with your Pixel, so sales and leads that browsers block still count once. Tested before you spend more on ads.",
    path: "/meta-capi",
  });
}

export default function MetaCapiPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Meta Conversions API (CAPI) Setup Service",
          description:
            "Server-side Meta Conversions API setup alongside browser pixel deduplication for accurate ad attribution and lower cost per lead.",
          path: "/meta-capi",
          serviceType: "Server-Side Conversion Tracking",
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: "Meta Conversions API" }], "/meta-capi")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
