"use client";

import React from "react";
import { ExternalLink, Wrench } from "lucide-react";

interface ToolsHubTabProps {
  baseUrl: string;
}

export function ToolsHubTab({ baseUrl }: ToolsHubTabProps) {
  const cleanBase = encodeURIComponent(baseUrl.replace(/\/+$/, ""));

  const externalTools = [
    {
      name: "Google Search Console",
      desc: "Submit sitemap.xml, inspect URLs, and monitor Google Search clicks & rankings.",
      href: "https://search.google.com/search-console",
    },
    {
      name: "Bing Webmaster Tools",
      desc: "Manage Bing indexing (feeds ChatGPT Search & Microsoft Copilot).",
      href: "https://www.bing.com/webmasters",
    },
    {
      name: "Google Rich Results Test",
      desc: "Validate JSON-LD Service, Organization, and FAQPage structured data.",
      href: `https://search.google.com/test/rich-results?url=${cleanBase}`,
    },
    {
      name: "Schema.org Validator",
      desc: "Inspect every JSON-LD entity and property emitted on your pages.",
      href: `https://validator.schema.org/#url=${cleanBase}`,
    },
    {
      name: "PageSpeed Insights",
      desc: "Audit Core Web Vitals (LCP, INP, CLS) on mobile and desktop.",
      href: `https://pagespeed.web.dev/analysis?url=${cleanBase}`,
    },
    {
      name: "OpenGraph & Social Debugger",
      desc: "Verify how DizitalGrow links preview on WhatsApp, LinkedIn, and X.",
      href: `https://www.opengraph.xyz/url/${cleanBase}`,
    },
  ];

  const internalTools = [
    { name: "SERP Preview Tool", path: "/tools/serp-preview" },
    { name: "Meta Title Generator", path: "/tools/meta-title-generator" },
    { name: "OpenGraph Preview", path: "/tools/open-graph-preview" },
    { name: "UTM Link Builder", path: "/tools/utm-builder" },
    { name: "Slug Generator", path: "/tools/slug-generator" },
    { name: "All Free Tools", path: "/tools" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <Wrench className="h-5 w-5 text-[#5C7A00] mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#050505]">
              SEO, Schema &amp; AI Search Verification Hub
            </h2>
            <p className="text-xs text-[#555555]">
              One-click verification links for Google, Bing, Schema.org, and Core Web Vitals.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {externalTools.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[6px] border border-[#E4E4E7] bg-[#FAFAFA] p-4 hover:border-[#050505] transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#050505]">{tool.name}</h3>
                  <ExternalLink className="h-3.5 w-3.5 text-[#777777] group-hover:text-[#050505]" />
                </div>
                <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">{tool.desc}</p>
              </div>
              <span className="text-[11px] font-semibold text-[#5C7A00]">
                Open Verification Tool →
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-6 space-y-3">
        <h3 className="text-sm font-bold text-[#050505]">
          DizitalGrow Built-In Free Marketing Tools
        </h3>
        <div className="flex flex-wrap gap-2">
          {internalTools.map((t) => (
            <a
              key={t.path}
              href={t.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#050505] hover:border-[#050505]"
            >
              {t.name}
              <ExternalLink className="h-3 w-3 text-[#777777]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
