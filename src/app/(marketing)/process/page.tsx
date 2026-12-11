import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/process";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/process", {
    title: "Our Process: From First Call to Launch",
    description:
      "Explore how DizitalGrow delivers digital projects through five clear, predictable stages: Discovery, Strategy, Build, Testing, and Launch.",
    path: "/process",
  });
}

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our process" }], "/process")} />
      <Body />
    </>
  );
}
