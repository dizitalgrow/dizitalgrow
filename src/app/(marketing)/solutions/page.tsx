import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/solutions/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/solutions", {
    title: "Website & App Solutions by Business Type",
    description:
      "Websites, online stores, landing pages, SaaS and mobile apps for every kind of business. Pick what you want to launch and see how we build it.",
    path: "/solutions",
  });
}

export default function SolutionsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions" }], "/solutions")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
