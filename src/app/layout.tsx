import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/seo/jsonld";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Web Development & Digital Marketing Agency | DizitalGrow",
  description:
    "Websites, web apps, Meta Ads, Google Ads, SEO and server-side conversion tracking for growing Indian businesses. Every lead measured, not guessed.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: "DizitalGrow — Grow Beyond Offline",
    description:
      "Websites, apps, ads, SEO and conversion tracking for growing Indian businesses.",
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
  },
  twitter: {
    card: "summary_large_image",
    title: "DizitalGrow — Grow Beyond Offline",
    description:
      "Websites, apps, ads, SEO and conversion tracking for growing Indian businesses.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${manrope.variable}`}>
      <body className="dg">
        <a href="#main" className="sr-only-focusable btn p" style={{ position: "fixed", top: 8, left: 8, zIndex: 100 }}>
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <Providers>
          <GoogleAnalytics />
          <ScrollManager />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
