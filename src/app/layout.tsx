import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Providers } from "@/components/providers";
import { DynamicJsonLd } from "@/components/seo/DynamicJsonLd";
import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";
import { SITE_LOCALE, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGES } from "@/lib/seo/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-head",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || SITE_URL).replace(/\/+$/, "");
  const defaultTitle =
    settings.global.defaultTitle ||
    "Web Development & Digital Marketing Agency | DizitalGrow";
  const defaultDescription =
    settings.global.defaultDescription ||
    "Websites, web apps, Meta Ads, Google Ads, SEO and server-side conversion tracking for growing Indian businesses. Every lead measured, not guessed.";
  const ogImages = settings.global.defaultOgImage
    ? [{ url: settings.global.defaultOgImage, width: 1200, height: 630, alt: defaultTitle }]
    : DEFAULT_OG_IMAGES;
  const twitterHandle = settings.global.twitterHandle || undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: defaultTitle,
      template: settings.global.titleTemplate || "%s | DizitalGrow",
    },
    description: defaultDescription,
    ...(settings.global.globalKeywords.length > 0
      ? { keywords: settings.global.globalKeywords }
      : {}),
    alternates: {
      canonical: baseUrl,
    },
    verification: {
      ...(settings.global.googleVerification
        ? { google: settings.global.googleVerification }
        : {}),
      ...(settings.global.bingVerification
        ? { other: { "msvalidate.01": settings.global.bingVerification } }
        : {}),
    },
    openGraph: {
      images: ogImages,
      title: defaultTitle,
      description: defaultDescription,
      type: "website",
      url: baseUrl,
      siteName: settings.schema.name || SITE_NAME,
      locale: SITE_LOCALE,
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription,
      ...(twitterHandle ? { site: twitterHandle, creator: twitterHandle } : {}),
    },
    icons: {
      icon: [
        { url: "/icon.png", type: "image/png" },
        { url: "/favicon.ico" },
      ],
      shortcut: "/icon.png",
      apple: "/icon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${manrope.variable}`}>
      <body className="dg">
        <a
          href="#main"
          className="sr-only-focusable btn p"
          style={{ position: "fixed", top: 8, left: 8, zIndex: 100 }}
        >
          Skip to content
        </a>
        <DynamicJsonLd />
        <Providers>
          <GoogleAnalytics />
          <ScrollManager />
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
