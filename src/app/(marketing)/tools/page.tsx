import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/tools/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/tools", {
    title: "Free Online Tools: GST, SEO, Invoices & More",
    description:
      "Free browser tools for business owners, freelancers, marketers and creators: GST calculator, invoice maker, SEO and social tools. No sign-up.",
    path: "/tools",
  });
}

export default function ToolsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Free tools" }], "/tools")} />
      <Body />
    </>
  );
}
