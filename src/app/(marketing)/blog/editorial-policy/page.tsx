import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/editorial-policy";

export const metadata: Metadata = {
  title: "Editorial Policy & Standards | DizitalGrow",
  description:
    "Our editorial standards: rigorous research, multi-stage peer review, verified data citations, correction protocol, and human-verified AI assistance.",
  alternates: {
    canonical: "https://dizitalgrow.in/blog/editorial-policy",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Editorial Policy & Standards | DizitalGrow",
    description:
      "Our editorial standards: rigorous research, multi-stage peer review, verified data citations, correction protocol, and human-verified AI assistance.",
    url: "https://dizitalgrow.in/blog/editorial-policy",
    type: "website",
    siteName: "DizitalGrow",
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Policy & Standards | DizitalGrow",
    description:
      "Our editorial standards: rigorous research, multi-stage peer review, verified data citations, correction protocol, and human-verified AI assistance.",
  },
};

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }, { name: "Editorial policy" }], "/blog/editorial-policy")} />
      <Body />
    </>
  );
}
