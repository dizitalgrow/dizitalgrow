"use client";

import React from "react";
import { ExternalLink, Shield } from "lucide-react";
import type { AiBotRule, RobotsSettings } from "@/lib/seo/seo-types";

interface RobotsSitemapsTabProps {
  robots: RobotsSettings;
  bots: AiBotRule[];
  globalIngestionEnabled: boolean;
  baseUrl: string;
  onChange: (robots: RobotsSettings) => void;
}

const ENDPOINTS = [
  { label: "robots.txt", path: "/robots.txt", desc: "Dynamic crawler & AI bot rules" },
  { label: "sitemap.xml", path: "/sitemap.xml", desc: "Auto-synced XML sitemap (excludes noIndex)" },
  { label: "llms.txt", path: "/llms.txt", desc: "Concise AI grounding markdown" },
  { label: "llms-full.txt", path: "/llms-full.txt", desc: "Full services + RAG FAQs for LLMs" },
];

export function RobotsSitemapsTab({
  robots,
  bots,
  globalIngestionEnabled,
  baseUrl,
  onChange,
}: RobotsSitemapsTabProps) {
  const cleanBase = baseUrl.replace(/\/+$/, "");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 rounded-[6px] border border-[#E4E4E7] bg-white p-6 space-y-5">
        <div className="flex items-start gap-2.5">
          <Shield className="h-5 w-5 text-[#5C7A00] mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#050505]">
              Robots.txt &amp; Sitemap Rules
            </h2>
            <p className="text-xs text-[#555555]">
              Control crawler access. Saving automatically updates <code className="font-mono">/robots.txt</code> and <code className="font-mono">/sitemap.xml</code>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Explicitly Allowed Paths (one per line)
            </label>
            <textarea
              rows={5}
              value={robots.allowedPaths.join("\n")}
              onChange={(e) =>
                onChange({
                  ...robots,
                  allowedPaths: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Disallowed Paths (one per line)
            </label>
            <textarea
              rows={5}
              value={robots.disallowedPaths.join("\n")}
              onChange={(e) =>
                onChange({
                  ...robots,
                  disallowedPaths: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#222222] mb-1">
            Crawl Delay (seconds, optional)
          </label>
          <input
            type="number"
            min={0}
            max={60}
            placeholder="None (recommended)"
            value={robots.crawlDelay ?? ""}
            onChange={(e) =>
              onChange({
                ...robots,
                crawlDelay: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="w-48 rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
          />
        </div>

        <div className="pt-3 border-t border-[#F0F0F2]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#555555] mb-3">
            Live Crawlable Endpoints
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ENDPOINTS.map((ep) => (
              <a
                key={ep.path}
                href={ep.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[6px] border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 hover:border-[#050505] transition-colors"
              >
                <div>
                  <p className="text-xs font-bold font-mono text-[#050505]">{ep.path}</p>
                  <p className="text-[11px] text-[#555555]">{ep.desc}</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#555555]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Generated robots.txt Preview */}
      <div className="lg:col-span-5 rounded-[6px] border border-[#E4E4E7] bg-[#0B0D10] p-5 text-white space-y-3 h-fit">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D5FF40]">
            Generated robots.txt Preview
          </span>
          <span className="text-[11px] font-mono text-[#A1A1AA]">/robots.txt</span>
        </div>
        <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#E4E4E7] font-mono max-h-[460px]">
          {[
            "User-agent: *",
            ...robots.allowedPaths.map((p) => `Allow: ${p}`),
            ...robots.disallowedPaths.map((p) => `Disallow: ${p}`),
            "",
            ...bots.map((b) =>
              [
                `User-agent: ${b.userAgent}`,
                ...(globalIngestionEnabled && b.allowed
                  ? [
                      ...robots.allowedPaths.map((p) => `Allow: ${p}`),
                      ...robots.disallowedPaths.map((p) => `Disallow: ${p}`),
                    ]
                  : ["Disallow: /"]),
              ].join("\n")
            ),
            "",
            `Sitemap: ${cleanBase}/sitemap.xml`,
          ].join("\n")}
        </pre>
      </div>
    </div>
  );
}
