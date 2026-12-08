import type { MetadataRoute } from "next";
import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");

  const aiRules = settings.aiSearch.bots.map((bot) => ({
    userAgent: bot.userAgent,
    ...(settings.aiSearch.globalIngestionEnabled && bot.allowed
      ? { allow: "/" }
      : { disallow: "/" }),
  }));

  return {
    rules: [
      {
        userAgent: "*",
        allow: settings.robots.allowedPaths.length > 0 ? settings.robots.allowedPaths : "/",
        disallow:
          settings.robots.disallowedPaths.length > 0
            ? settings.robots.disallowedPaths
            : ["/api/", "/admin-seo", "/login", "/admin"],
        ...(settings.robots.crawlDelay ? { crawlDelay: settings.robots.crawlDelay } : {}),
      },
      ...aiRules,
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
