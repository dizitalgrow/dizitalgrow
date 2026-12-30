import type { Metadata } from "next";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/tools/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/tools", {
    title: "30 Free Online Tools: GST, EMI, SEO, Invoices",
    description:
      "Free browser tools for Indian businesses, freelancers and creators: GST and EMI calculators, invoice maker, ROAS, WhatsApp link and SEO tools.",
    path: "/tools",
  });
}

export default function ToolsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Free tools" }], "/tools")} />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Free online tools",
          description:
            "Free browser tools for Indian businesses, freelancers and creators: GST and EMI calculators, invoice maker, ROAS, WhatsApp link and SEO tools.",
          path: "/tools",
          items: Object.values(TOOL_CATEGORIES)
            .flatMap((category) => category.toolSlugs)
            .map((slug) => ({ name: TOOLS_DATA[slug].title, path: `/tools/${slug}` })),
        })}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
