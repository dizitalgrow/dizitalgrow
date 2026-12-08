import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRIES_DATA } from "@/constants/industries-data";
import { INDUSTRY_BODIES } from "@/content/industries/registry";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";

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

  const canonical = `https://dizitalgrow.in/industries/${slug}`;

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical },
    openGraph: {
      images: DEFAULT_OG_IMAGES,
      title: industry.metaTitle,
      description: industry.metaDescription,
      url: canonical,
      siteName: "DizitalGrow",
      locale: "en_IN",
      type: "website",
    },
  };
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
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries", path: "/industries" }, { name: industry.title }], path)} />
      <Body />
    </>
  );
}
