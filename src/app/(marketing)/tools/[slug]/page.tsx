import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";
import { ToolRenderer } from "@/features/tools/components/ToolRenderer";
import { TOOL_BODIES } from "@/content/tools/registry";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, webApplicationJsonLd } from "@/lib/seo/jsonld";

/** Career tools serve job seekers and students. */
const CAREER_CATEGORY = "career-students";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categorySlugs = Object.keys(TOOL_CATEGORIES).map((slug) => ({ slug }));
  const toolSlugs = Object.keys(TOOLS_DATA).map((slug) => ({ slug }));
  return [...categorySlugs, ...toolSlugs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (TOOL_CATEGORIES[slug]) {
    const category = TOOL_CATEGORIES[slug];
    const canonical = `https://dizitalgrow.in/tools/${slug}`;
    return {
      title: `${category.name} Free Tools | DizitalGrow`,
      description: category.description,
      alternates: { canonical },
      openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: `${category.name} Free Tools | DizitalGrow`,
        description: category.description,
        url: canonical,
        siteName: "DizitalGrow",
        locale: "en_IN",
        type: "website",
      },
    };
  }

  if (TOOLS_DATA[slug]) {
    const tool = TOOLS_DATA[slug];
    const canonical = `https://dizitalgrow.in/tools/${slug}`;
    return {
      title: tool.metaTitle,
      description: tool.metaDescription,
      alternates: { canonical },
      openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: tool.metaTitle,
        description: tool.metaDescription,
        url: canonical,
        siteName: "DizitalGrow",
        locale: "en_IN",
        type: "website",
      },
    };
  }

  return {
    title: "Tool Not Found | DizitalGrow",
  };
}

export default async function ToolOrCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const content = TOOL_BODIES[slug];
  const path = `/tools/${slug}`;

  const category = TOOL_CATEGORIES[slug];
  if (category && content) {
    const { Body } = content;
    return (
      <>
        <JsonLd data={breadcrumbJsonLd([{ name: "Free tools", path: "/tools" }, { name: category.name }], path)} />
        <Body />
      </>
    );
  }

  const tool = TOOLS_DATA[slug];
  if (!tool || !content) {
    notFound();
  }

  const toolCategory = TOOL_CATEGORIES[tool.categorySlug];
  const { Body, faqs } = content;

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
      {faqs.length > 0 && <JsonLd data={faqPageJsonLd(faqs)} />}
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Free tools", path: "/tools" },
            ...(toolCategory ? [{ name: toolCategory.name, path: `/tools/${tool.categorySlug}` }] : []),
            { name: tool.title },
          ],
          path
        )}
      />
      <Body
        tool={
          <section className="wrap" style={{ paddingBottom: 96 }}>
            <ToolRenderer slug={slug} />
          </section>
        }
      />
    </>
  );
}
