import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRIES_DATA } from "@/constants/industries-data";
import { INDUSTRY_BODIES } from "@/content/industries/registry";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(INDUSTRIES_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA[slug];

  if (!industry) {
    return { title: "Industry Not Found | DizitalGrow" };
  }

  return getDynamicPageSeo(`/industries/${slug}`, {
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA[slug];
  const content = INDUSTRY_BODIES[slug];

  if (!industry || !content) {
    notFound();
  }

  const path = `/industries/${slug}`;
  const { Body, faqs } = content;

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: `Websites and marketing for ${industry.title}`, description: industry.metaDescription, path })} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries", path: "/industries" }, { name: industry.title }], path)} />
      <Body />
    </>
  );
}
