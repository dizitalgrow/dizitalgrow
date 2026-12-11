import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/about";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/about", {
    title: "About Us: Web & Digital Marketing Agency India",
    description:
      "DizitalGrow is an Indian agency building websites, apps, ads and tracking for businesses across India. See who we are and how we work with clients.",
    path: "/about",
  });
}

export const revalidate = 3600;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About" }], "/about")} />
      <Body />
    </>
  );
}
