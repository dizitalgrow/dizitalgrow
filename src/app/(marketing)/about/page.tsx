import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/about";

export const metadata: Metadata = {
  title: "About Us: Digital Growth for Indian Businesses | DizitalGrow",
  description:
    "Learn why DizitalGrow exists: making digital opportunities accessible and helping businesses grow through technology, marketing, and measurable strategies.",
  alternates: {
    canonical: "https://dizitalgrow.in/about",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "About DizitalGrow — Digital Growth Platform",
    description:
      "To make digital opportunities more accessible and help people and businesses grow through technology and digital innovation.",
    url: "https://dizitalgrow.in/about",
    siteName: "DizitalGrow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About DizitalGrow — Digital Growth Platform",
    description:
      "Learn how DizitalGrow simplifies the digital journey by uniting engineering, marketing, and verified telemetry.",
  },
};

export const revalidate = 3600;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About" }], "/about")} />
      <Body />
    </>
  );
}
