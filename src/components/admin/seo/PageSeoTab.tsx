"use client";

import React, { useState } from "react";
import { FileText, Plus, SearchCheck, Share2, Trash2 } from "lucide-react";
import type { ChangeFrequency, PageSeoEntry } from "@/lib/seo/seo-types";

interface PageSeoTabProps {
  pages: PageSeoEntry[];
  baseUrl: string;
  onChange: (pages: PageSeoEntry[]) => void;
}

export function PageSeoTab({ pages, baseUrl, onChange }: PageSeoTabProps) {
  const [selectedPath, setSelectedPath] = useState(pages[0]?.path || "/");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPath, setNewPath] = useState("");
  const [newLabel, setNewLabel] = useState("");

  const activePage = pages.find((p) => p.path === selectedPath) || pages[0];
  const cleanBase = baseUrl.replace(/\/+$/, "");

  function updatePage(path: string, patch: Partial<PageSeoEntry>) {
    onChange(pages.map((p) => (p.path === path ? { ...p, ...patch } : p)));
  }

  function handleAddCustomPage(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = newPath.trim().startsWith("/") ? newPath.trim() : `/${newPath.trim()}`;
    if (!cleaned || pages.some((p) => p.path === cleaned)) return;

    const created: PageSeoEntry = {
      path: cleaned,
      label: newLabel.trim() || cleaned,
      category: "Custom",
      title: `${newLabel.trim() || cleaned} | DizitalGrow`,
      description: "",
      keywords: [],
      canonicalUrl: `${cleanBase}${cleaned}`,
      ogImage: `${cleanBase}/opengraph-image`,
      noIndex: false,
      sitemapPriority: 0.8,
      changeFrequency: "monthly",
      isCustom: true,
    };

    onChange([...pages, created]);
    setSelectedPath(cleaned);
    setNewPath("");
    setNewLabel("");
    setShowAddForm(false);
  }

  function handleDeleteCustomPage(path: string) {
    const next = pages.filter((p) => p.path !== path);
    onChange(next);
    if (selectedPath === path && next[0]) {
      setSelectedPath(next[0].path);
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* Left: Page List */}
      <div className="xl:col-span-3 rounded-[10px] border border-[#E4E4E7] bg-white p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#050505]">
            Pages &amp; Services ({pages.length})
          </h2>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-[6px] bg-[#050505] px-2.5 py-1 text-xs font-semibold text-[#D5FF40] hover:bg-[#1A1A1A]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Page
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddCustomPage}
            className="rounded-[6px] border border-[#E4E4E7] bg-[#FAFAFA] p-3 space-y-2"
          >
            <input
              type="text"
              required
              value={newPath}
              onChange={(e) => setNewPath(e.target.value)}
              placeholder="/services/custom-slug"
              className="w-full rounded-[6px] border border-[#D4D4D8] bg-white px-2.5 py-1.5 text-xs font-mono"
            />
            <input
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Page label (e.g. Service: AI Chatbots)"
              className="w-full rounded-[6px] border border-[#D4D4D8] bg-white px-2.5 py-1.5 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-2.5 py-1 text-xs text-[#555555]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[6px] bg-[#050505] px-3 py-1 text-xs font-semibold text-[#D5FF40]"
              >
                Create
              </button>
            </div>
          </form>
        )}

        <div className="space-y-1 max-h-[600px] overflow-y-auto pr-1">
          {pages.map((p) => {
            const isSelected = p.path === activePage?.path;
            return (
              <button
                key={p.path}
                type="button"
                onClick={() => setSelectedPath(p.path)}
                className={`w-full text-left rounded-[8px] px-3 py-2.5 transition-colors border ${
                  isSelected
                    ? "border-[#050505] bg-[#050505] text-white"
                    : "border-transparent hover:bg-[#F4F4F5] text-[#050505]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold truncate">{p.label}</span>
                  <span
                    className={`rounded-[4px] px-1.5 py-0.5 text-[10px] font-medium shrink-0 ${
                      isSelected
                        ? "bg-[#D5FF40] text-[#050505]"
                        : "bg-[#F4F4F5] text-[#555555]"
                    }`}
                  >
                    {p.category}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className={`font-mono text-[11px] truncate ${
                      isSelected ? "text-[#D4D4D8]" : "text-[#666666]"
                    }`}
                  >
                    {p.path}
                  </span>
                  {p.noIndex && (
                    <span className="text-[10px] font-semibold text-red-400">noIndex</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Page SEO Editor */}
      {activePage && (
        <div className="xl:col-span-5 rounded-[10px] border border-[#E4E4E7] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0F0F2]">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#5C7A00]" />
              <h3 className="text-base font-bold text-[#050505]">{activePage.label}</h3>
              <code className="rounded bg-[#F4F4F5] px-2 py-0.5 text-xs font-mono text-[#333333]">
                {activePage.path}
              </code>
            </div>
            {activePage.isCustom && (
              <button
                type="button"
                onClick={() => handleDeleteCustomPage(activePage.path)}
                className="inline-flex items-center gap-1 rounded-[6px] border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#222222]">Meta Title</label>
              <span
                className={`text-[11px] font-medium ${
                  activePage.title.length <= 65 ? "text-[#5C7A00]" : "text-amber-600"
                }`}
              >
                {activePage.title.length} / 60 chars
              </span>
            </div>
            <input
              type="text"
              value={activePage.title}
              onChange={(e) => updatePage(activePage.path, { title: e.target.value })}
              className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#222222]">Meta Description</label>
              <span
                className={`text-[11px] font-medium ${
                  activePage.description.length <= 160 ? "text-[#5C7A00]" : "text-amber-600"
                }`}
              >
                {activePage.description.length} / 160 chars
              </span>
            </div>
            <textarea
              rows={3}
              value={activePage.description}
              onChange={(e) =>
                updatePage(activePage.path, { description: e.target.value })
              }
              className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Target Keywords (comma-separated)
            </label>
            <textarea
              rows={2}
              value={activePage.keywords.join(", ")}
              onChange={(e) =>
                updatePage(activePage.path, {
                  keywords: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Canonical URL Override
              </label>
              <input
                type="url"
                value={activePage.canonicalUrl}
                onChange={(e) =>
                  updatePage(activePage.path, { canonicalUrl: e.target.value })
                }
                className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-xs font-mono focus:border-[#050505] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                OpenGraph Image URL
              </label>
              <input
                type="text"
                value={activePage.ogImage}
                onChange={(e) =>
                  updatePage(activePage.path, { ogImage: e.target.value })
                }
                className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-xs focus:border-[#050505] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F0F0F2]">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Sitemap Priority
              </label>
              <input
                type="number"
                min={0}
                max={1}
                step={0.05}
                value={activePage.sitemapPriority}
                onChange={(e) =>
                  updatePage(activePage.path, {
                    sitemapPriority: Math.min(1, Math.max(0, Number(e.target.value) || 0)),
                  })
                }
                className="w-full rounded-[6px] border border-[#D4D4D8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Change Frequency
              </label>
              <select
                value={activePage.changeFrequency}
                onChange={(e) =>
                  updatePage(activePage.path, {
                    changeFrequency: e.target.value as ChangeFrequency,
                  })
                }
                className="w-full rounded-[6px] border border-[#D4D4D8] bg-white px-3 py-2 text-sm"
              >
                <option value="daily">daily</option>
                <option value="weekly">weekly</option>
                <option value="monthly">monthly</option>
                <option value="yearly">yearly</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={activePage.noIndex}
              onChange={(e) =>
                updatePage(activePage.path, { noIndex: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#D4D4D8] accent-[#050505]"
            />
            <span className="text-xs font-semibold text-[#222222]">
              noIndex (Exclude from Google Search &amp; Sitemap)
            </span>
          </label>
        </div>
      )}

      {/* Right: Google SERP + Social Card Live Previews (like Reference Image 2) */}
      {activePage && (
        <div className="xl:col-span-4 space-y-5">
          <div className="rounded-[10px] border border-[#E4E4E7] bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#555555]">
              <SearchCheck className="h-4 w-4 text-[#5C7A00]" />
              Google SERP Live Snippet
            </div>
            <div className="rounded-[8px] border border-[#F0F0F2] bg-[#FAFAFA] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[10px] font-bold text-[#D5FF40]">
                  DG
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#202124]">DizitalGrow</p>
                  <p className="text-[11px] text-[#4d5156] truncate">
                    {activePage.canonicalUrl || `${cleanBase}${activePage.path}`}
                  </p>
                </div>
              </div>
              <p className="text-[15px] font-medium text-[#1a0dab] leading-snug pt-0.5">
                {activePage.title}
              </p>
              <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-3">
                {activePage.description || "No meta description set."}
              </p>
            </div>
          </div>

          <div className="rounded-[10px] border border-[#E4E4E7] bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#555555]">
              <Share2 className="h-4 w-4 text-[#5C7A00]" />
              Social Share Card Preview (OpenGraph)
            </div>
            <div className="overflow-hidden rounded-[8px] border border-[#E4E4E7]">
              <div className="h-36 bg-[#050505] flex items-center justify-between px-5 text-white">
                <div>
                  <span className="inline-block rounded-[3px] bg-[#D5FF40] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#050505]">
                    DIZITALGROW
                  </span>
                  <p className="mt-2 text-sm font-semibold max-w-[210px] line-clamp-2">
                    {activePage.title}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#D5FF40] border border-[#D5FF40]/30 px-2 py-1 rounded">
                  1200 x 630
                </span>
              </div>
              <div className="bg-[#FAFAFA] px-4 py-3">
                <p className="text-[10px] uppercase tracking-wider text-[#777777]">
                  {cleanBase.replace(/^https?:\/\//, "")}
                </p>
                <p className="text-xs font-semibold text-[#050505] truncate mt-0.5">
                  {activePage.title}
                </p>
                <p className="text-[11px] text-[#555555] line-clamp-2 mt-0.5">
                  {activePage.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
