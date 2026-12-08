import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/JsonLd";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { organizationJsonLd } from "@/lib/seo/jsonld";
import { SITE_LOCALE, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGES } from "@/lib/seo/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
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
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] antialiased flex flex-col justify-between selection:bg-[#D5FF40] selection:text-[#050505] transition-colors duration-200">
        <JsonLd data={organizationJsonLd()} />
        <Providers>
          <GoogleAnalytics />
          <ScrollManager />
          <Header />
          <main className="pt-16 flex-1 bg-[var(--color-bg-primary)] transition-colors duration-200">
            {children}
          </main>
          <Footer />
          <MobileCtaBar />
        </Providers>
      </body>
    </html>
  );
}
