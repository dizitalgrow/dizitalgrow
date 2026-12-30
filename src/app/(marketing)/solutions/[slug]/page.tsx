import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLUTIONS_DATA } from "@/constants/solutions-data";
import { SOLUTION_BODIES } from "@/content/solutions/registry";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";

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

  return getDynamicPageSeo(`/solutions/${slug}`, {
    title: solution.metaTitle,
    description: solution.metaDescription,
    path: `/solutions/${slug}`,
  });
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
      <JsonLd data={serviceJsonLd({ name: solution.title, description: solution.metaDescription, path })} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions", path: "/solutions" }, { name: solution.title }], path)} />
      <Body />
    </>
  );
}
