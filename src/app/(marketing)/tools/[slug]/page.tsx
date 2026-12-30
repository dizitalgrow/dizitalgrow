import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";
import { ToolRenderer } from "@/features/tools/components/ToolRenderer";
import { TOOL_CATEGORY_PAGES } from "@/content/tools/categories";
import { TOOL_PAGES } from "@/content/tools/pages";
import { ToolCategoryPage } from "@/content/tools/ToolCategoryPage";
import { ToolPage } from "@/content/tools/ToolPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, webApplicationJsonLd } from "@/lib/seo/jsonld";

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
      title: category.metaTitle,
      description: category.description,
      alternates: { canonical },
      openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: `${category.metaTitle} | DizitalGrow`,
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

export default async function ToolOrCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const path = `/tools/${slug}`;

  const category = TOOL_CATEGORIES[slug];
  if (category) {
    return (
      <>
        <JsonLd data={breadcrumbJsonLd([{ name: "Free tools", path: "/tools" }, { name: category.name }], path)} />
        <JsonLd
          data={collectionPageJsonLd({
            name: category.metaTitle,
            description: category.description,
            path,
            items: category.toolSlugs.map((tool) => ({ name: TOOLS_DATA[tool].title, path: `/tools/${tool}` })),
          })}
        />
        <JsonLd data={faqPageJsonLd(TOOL_CATEGORY_PAGES[slug].faqs)} />
        <ToolCategoryPage slug={slug} />
      </>
    );
  }

  const tool = TOOLS_DATA[slug];
  const content = TOOL_PAGES[slug];
  if (!tool || !content) {
    notFound();
  }

  const toolCategory = TOOL_CATEGORIES[tool.categorySlug];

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
            ...(toolCategory ? [{ name: toolCategory.name, path: `/tools/${tool.categorySlug}` }] : []),
            { name: tool.title },
          ],
          path
        )}
      />
      <ToolPage content={content} categorySlug={tool.categorySlug} tool={<ToolRenderer slug={slug} />} />
    </>
  );
}
