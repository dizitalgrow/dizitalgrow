import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/industries/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/industries", {
    title: "Websites & Marketing by Industry",
    description:
      "Websites, ads and conversion tracking for healthcare, real estate, education, retail, manufacturing and professional services businesses in India.",
    path: "/industries",
  });
}

export default function IndustriesDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries" }], "/industries")} />
      <Body />
    </>
  );
}
