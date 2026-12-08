import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedReading } from "@/components/blog/RelatedReading";
import { SERVICE_READING } from "@/constants/blog-categories";
import { SERVICE_DETAIL_PAGES } from "@/constants/site-data";
import { SERVICE_BODIES } from "@/content/services/registry";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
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
  const title = `${service.title} in India | DizitalGrow`;
  const description = service.heroDescription;
  const canonical = `https://dizitalgrow.in/services/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      images: DEFAULT_OG_IMAGES,
      locale: "en_IN",
      title,
      description,
      url: canonical,
      siteName: "DizitalGrow",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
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
