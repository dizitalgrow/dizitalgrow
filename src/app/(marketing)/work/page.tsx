import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/work";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/work", {
    title: "Our Work: Website & App Project Examples",
    description:
      "See how we would plan and build a clinic portal, an online store and a manufacturer's website. Concept projects, clearly labelled, with our reasoning.",
    path: "/work",
  });
}

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Work" }], "/work")} />
      <Body />
    </>
  );
}
