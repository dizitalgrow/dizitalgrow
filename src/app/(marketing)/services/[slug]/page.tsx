import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedReading } from "@/components/blog/RelatedReading";
import { SERVICE_READING } from "@/constants/blog-categories";
import { SERVICE_DETAIL_PAGES } from "@/constants/site-data";
import { SERVICE_BODIES } from "@/content/services/registry";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(SERVICE_DETAIL_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAIL_PAGES[slug];

  if (!service) {
    return {
      title: "Service Not Found | DizitalGrow",
    };
  }

  // Keyword first, about 60 characters or less
  return getDynamicPageSeo(`/services/${slug}`, {
    title: `${service.title} in India | DizitalGrow`,
    description: service.heroDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICE_DETAIL_PAGES[slug];
  const content = SERVICE_BODIES[slug];

  if (!service || !content) {
    notFound();
  }

  const path = `/services/${slug}`;
  const { Body, faqs } = content;

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: service.heroDescription,
          path,
          serviceType: service.category,
        })}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: service.title }], path)} />
      <Body guides={<RelatedReading categories={SERVICE_READING[slug] ?? []} />} />
    </>
  );
}
