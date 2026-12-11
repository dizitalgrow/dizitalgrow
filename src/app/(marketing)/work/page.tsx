import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/work";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/work", {
    title: "Our Work: Website & App Project Examples",
    description:
      "Concept demonstrations of how DizitalGrow plans websites, web apps and conversion tracking. Example builds to show our approach.",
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
