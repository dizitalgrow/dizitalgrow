import type { Metadata } from "next";
import { SOLUTIONS_DATA } from "@/constants/solutions-data";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, collectionPageJsonLd } from "@/lib/seo/jsonld";
import Body, { faqs } from "@/content/solutions/index";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/solutions", {
    title: "Stores, Landing Pages, SaaS & Portfolio Sites",
    description:
      "Online stores, ad landing pages, SaaS products and personal websites. See which one fits your goal, what you get and how we build each one.",
    path: "/solutions",
  });
}

export default function SolutionsDirectoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions" }], "/solutions")} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Website and app solutions",
          description:
            "Online stores, ad landing pages, SaaS products and personal websites. See which one fits your goal, what you get and how we build each one.",
          path: "/solutions",
          items: Object.entries(SOLUTIONS_DATA).map(([slug, item]) => ({ name: item.title, path: `/solutions/${slug}` })),
        })}
      />
      <Body />
    </>
  );
}
