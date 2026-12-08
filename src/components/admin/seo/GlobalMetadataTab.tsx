"use client";

import React from "react";
import { Globe, Share2, SearchCheck } from "lucide-react";
import type { GlobalMetadataSettings } from "@/lib/seo/seo-types";

interface GlobalMetadataTabProps {
  global: GlobalMetadataSettings;
  onChange: (global: GlobalMetadataSettings) => void;
}

export function GlobalMetadataTab({ global, onChange }: GlobalMetadataTabProps) {
  function updateField<K extends keyof GlobalMetadataSettings>(
    key: K,
    value: GlobalMetadataSettings[K]
  ) {
    onChange({ ...global, [key]: value });
  }

  const titleLen = global.defaultTitle.length;
  const descLen = global.defaultDescription.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Form */}
      <div className="lg:col-span-7 rounded-[6px] border border-[#E4E4E7] bg-white p-6 space-y-5">
        <div className="flex items-start gap-2.5">
          <Globe className="h-5 w-5 text-[#5C7A00] mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#050505]">
              Application-Wide Site Identity &amp; Meta Defaults
            </h2>
            <p className="text-xs text-[#555555] mt-0.5">
              Baseline settings applied across the root layout and any page without a custom override.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Base Canonical Site URL
            </label>
            <input
              type="url"
              value={global.baseUrl}
              onChange={(e) => updateField("baseUrl", e.target.value)}
              placeholder="https://dizitalgrow.in"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#222222]">
                Default Site Meta Title
              </label>
              <span
                className={`text-[11px] font-medium ${
                  titleLen <= 60 ? "text-[#5C7A00]" : "text-amber-600"
                }`}
              >
                {titleLen} / 60 chars {titleLen <= 60 ? "(Optimal)" : "(Long)"}
              </span>
            </div>
            <input
              type="text"
              value={global.defaultTitle}
              onChange={(e) => updateField("defaultTitle", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Title Template Pattern (Sub-Pages)
            </label>
            <input
              type="text"
              value={global.titleTemplate}
              onChange={(e) => updateField("titleTemplate", e.target.value)}
              placeholder="%s | DizitalGrow"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
            <p className="text-[11px] text-[#777777] mt-1">
              Use <code className="font-mono">%s</code> as the page title placeholder.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#222222]">
                Default Meta Description
              </label>
              <span
                className={`text-[11px] font-medium ${
                  descLen <= 160 ? "text-[#5C7A00]" : "text-amber-600"
                }`}
              >
                {descLen} / 160 chars
              </span>
            </div>
            <textarea
              rows={3}
              value={global.defaultDescription}
              onChange={(e) => updateField("defaultDescription", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Default OpenGraph Image URL
              </label>
              <input
                type="text"
                value={global.defaultOgImage}
                onChange={(e) => updateField("defaultOgImage", e.target.value)}
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Twitter / X Handle
              </label>
              <input
                type="text"
                value={global.twitterHandle}
                onChange={(e) => updateField("twitterHandle", e.target.value)}
                placeholder="@dizitalgrow"
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F0F0F2]">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Google Search Console Verification Token
              </label>
              <input
                type="text"
                value={global.googleVerification}
                onChange={(e) => updateField("googleVerification", e.target.value)}
                placeholder="google-site-verification content token"
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm font-mono focus:border-[#050505] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Bing Webmaster Verification (msvalidate.01)
              </label>
              <input
                type="text"
                value={global.bingVerification}
                onChange={(e) => updateField("bingVerification", e.target.value)}
                placeholder="msvalidate.01 token"
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm font-mono focus:border-[#050505] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Global Keywords (comma-separated)
            </label>
            <textarea
              rows={2}
              value={global.globalKeywords.join(", ")}
              onChange={(e) =>
                updateField(
                  "globalKeywords",
                  e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                )
              }
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right Previews */}
      <div className="lg:col-span-5 space-y-5">
        {/* Google SERP Preview */}
        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#555555]">
            <SearchCheck className="h-4 w-4 text-[#5C7A00]" />
            Google SERP Live Snippet
          </div>
          <div className="rounded-[6px] border border-[#F0F0F2] bg-[#FAFAFA] p-4 space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#050505] text-[10px] font-bold text-[#D5FF40]">
                D
              </span>
              <div>
                <p className="text-xs font-medium text-[#202124]">DizitalGrow</p>
                <p className="text-[11px] text-[#4d5156]">{global.baseUrl}</p>
              </div>
            </div>
            <p className="text-base font-medium text-[#1a0dab] leading-snug pt-1">
              {global.defaultTitle}
            </p>
            <p className="text-xs text-[#4d5156] leading-relaxed">
              {global.defaultDescription}
            </p>
          </div>
        </div>

        {/* Social Share Card Preview */}
        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#555555]">
            <Share2 className="h-4 w-4 text-[#5C7A00]" />
            Social Share Card Preview (OpenGraph)
          </div>
          <div className="overflow-hidden rounded-[6px] border border-[#E4E4E7]">
            <div className="h-36 bg-[#050505] flex items-center justify-between px-6 text-white">
              <div>
                <span className="inline-block rounded-[2px] bg-[#D5FF40] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#050505]">
                  DIZITALGROW
                </span>
                <p className="mt-2 text-sm font-semibold max-w-[240px] line-clamp-2">
                  {global.defaultTitle}
                </p>
              </div>
              <span className="text-[10px] font-mono text-[#D5FF40] border border-[#D5FF40]/30 px-2 py-1 rounded">
                1200 x 630
              </span>
            </div>
            <div className="bg-[#FAFAFA] px-4 py-3">
              <p className="text-[10px] uppercase tracking-wider text-[#777777]">
                {global.baseUrl.replace(/^https?:\/\//, "")}
              </p>
              <p className="text-xs font-semibold text-[#050505] truncate mt-0.5">
                {global.defaultTitle}
              </p>
              <p className="text-[11px] text-[#555555] line-clamp-2 mt-0.5">
                {global.defaultDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
