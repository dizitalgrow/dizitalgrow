import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLUTIONS_DATA } from "@/constants/solutions-data";
import { SOLUTION_BODIES } from "@/content/solutions/registry";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SOLUTIONS_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS_DATA[slug];

  if (!solution) {
    return { title: "Solution Not Found | DizitalGrow" };
  }

  const canonical = `https://dizitalgrow.in/solutions/${slug}`;

  return {
    title: solution.metaTitle,
    description: solution.metaDescription,
    alternates: { canonical },
    openGraph: {
      images: DEFAULT_OG_IMAGES,
      title: solution.metaTitle,
      description: solution.metaDescription,
      url: canonical,
      siteName: "DizitalGrow",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = SOLUTIONS_DATA[slug];
  const content = SOLUTION_BODIES[slug];

  if (!solution || !content) {
    notFound();
  }

  const path = `/solutions/${slug}`;
  const { Body, faqs } = content;

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions", path: "/solutions" }, { name: solution.title }], path)} />
      <Body />
    </>
  );
}
