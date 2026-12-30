import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { TOOLS_DATA } from "@/constants/tools-data";
import { ToolRenderer } from "@/features/tools/components/ToolRenderer";
import { TOOL_PAGES } from "@/content/tools/pages";
import { ToolPage } from "@/content/tools/ToolPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, webApplicationJsonLd } from "@/lib/seo/jsonld";

/** Career tools serve job seekers and students. */
const CAREER_CATEGORY = "career-students";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(TOOLS_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (TOOLS_DATA[slug]) {
    const tool = TOOLS_DATA[slug];
    return getDynamicPageSeo(`/tools/${slug}`, {
      title: tool.metaTitle,
      description: tool.metaDescription,
      path: `/tools/${slug}`,
    });
  }

  return {
    title: "Tool Not Found | DizitalGrow",
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const path = `/tools/${slug}`;

  const tool = TOOLS_DATA[slug];
  const content = TOOL_PAGES[slug];
  if (!tool || !content) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: tool.title,
          description: tool.description,
          path,
          category: tool.categorySlug === CAREER_CATEGORY ? "EducationalApplication" : "BusinessApplication",
        })}
      />
      <JsonLd data={faqPageJsonLd(content.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Free tools", path: "/tools" },
            { name: tool.title },
          ],
          path
        )}
      />
      <ToolPage content={content} categorySlug={tool.categorySlug} tool={<ToolRenderer slug={slug} />} />
    </>
  );
}
