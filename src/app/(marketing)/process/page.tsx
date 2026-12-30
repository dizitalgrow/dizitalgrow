import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/process";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/process", {
    title: "Our Process: From First Call to Launch",
    description:
      "How a DizitalGrow project runs in five stages: audit, written plan, build, testing and launch. See what you receive at each stage and what we need.",
    path: "/process",
  });
}

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our process" }], "/process")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Body />
    </>
  );
}
