"use client";

import React, { useState } from "react";
import { Plus, Trash2, Search, CheckCircle2, Circle } from "lucide-react";
import type {
  CompetitionLevel,
  KeywordItem,
  KeywordPriority,
  SearchIntent,
} from "@/lib/seo/seo-types";

interface KeywordsTabProps {
  keywords: KeywordItem[];
  pages: { path: string; label: string }[];
  onChange: (keywords: KeywordItem[]) => void;
}

export function KeywordsTab({ keywords, pages, onChange }: KeywordsTabProps) {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [targetPage, setTargetPage] = useState(pages[0]?.path || "/services/web-development");
  const [intent, setIntent] = useState<SearchIntent>("Commercial");
  const [priority, setPriority] = useState<KeywordPriority>("P1");
  const [monthlyVolume, setMonthlyVolume] = useState("1,200");
  const [targetRank, setTargetRank] = useState(1);
  const [competition, setCompetition] = useState<CompetitionLevel>("Medium");

  const filtered = keywords.filter(
    (k) =>
      k.query.toLowerCase().includes(search.toLowerCase()) ||
      k.targetPage.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    const item: KeywordItem = {
      id: `kw-${Date.now()}`,
      query: query.trim(),
      targetPage,
      intent,
      priority,
      monthlyVolume: monthlyVolume.trim() || "—",
      targetRank: Number(targetRank) || 1,
      currentRank: null,
      competition,
      active: true,
    };
    onChange([item, ...keywords]);
    setQuery("");
  }

  function updateKeyword(id: string, patch: Partial<KeywordItem>) {
    onChange(keywords.map((k) => (k.id === id ? { ...k, ...patch } : k)));
  }

  function deleteKeyword(id: string) {
    onChange(keywords.filter((k) => k.id !== id));
  }

  return (
    <div className="space-y-6">
      {/* Add Keyword Card */}
      <form
        onSubmit={handleAdd}
        className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#050505]">
              Add Target Search Keyword
            </h2>
            <p className="text-xs text-[#555555]">
              Track high-intent Google &amp; AI search queries mapped to DizitalGrow service pages.
            </p>
          </div>
          <span className="rounded-[4px] bg-[#F4F4F5] px-2.5 py-1 text-xs font-medium text-[#333333]">
            {keywords.filter((k) => k.active).length} Active / {keywords.length} Total
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Target Query
            </label>
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. best website making company India"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Destination Page
            </label>
            <select
              value={targetPage}
              onChange={(e) => setTargetPage(e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            >
              {pages.map((p) => (
                <option key={p.path} value={p.path}>
                  {p.path} ({p.label})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Intent
            </label>
            <select
              value={intent}
              onChange={(e) => setIntent(e.target.value as SearchIntent)}
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
            >
              <option value="Commercial">Commercial</option>
              <option value="Transactional">Transactional</option>
              <option value="Informational">Informational</option>
              <option value="Navigational">Navigational</option>
            </select>
          </div>

          <div className="md:col-span-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as KeywordPriority)}
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-2 py-2 text-sm focus:border-[#050505] focus:outline-none"
            >
              <option value="P1">P1</option>
              <option value="P2">P2</option>
              <option value="P3">P3</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[#050505] px-3 py-2 text-sm font-semibold text-[#D5FF40] hover:bg-[#1A1A1A]"
            >
              <Plus className="h-4 w-4" />
              Add Keyword
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Monthly Volume
            </label>
            <input
              type="text"
              value={monthlyVolume}
              onChange={(e) => setMonthlyVolume(e.target.value)}
              placeholder="e.g. 2,900"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-1.5 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Target Rank (Top 1–3)
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={targetRank}
              onChange={(e) => setTargetRank(Number(e.target.value))}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-1.5 text-sm focus:border-[#050505] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
              Competition
            </label>
            <select
              value={competition}
              onChange={(e) => setCompetition(e.target.value as CompetitionLevel)}
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-3 py-1.5 text-sm focus:border-[#050505] focus:outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      </form>

      {/* Keyword Table */}
      <div className="rounded-[6px] border border-[#E4E4E7] bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] px-5 py-3.5">
          <h3 className="text-sm font-bold text-[#050505]">
            Tracked Keywords ({filtered.length})
          </h3>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#777777]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter keywords or routes..."
              className="w-full rounded-[4px] border border-[#D4D4D8] pl-8 pr-3 py-1.5 text-xs focus:border-[#050505] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-[11px] uppercase tracking-wider text-[#555555]">
              <tr>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Keyword / Query</th>
                <th className="px-4 py-3 font-semibold">Target Page</th>
                <th className="px-4 py-3 font-semibold">Intent</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Volume</th>
                <th className="px-4 py-3 font-semibold">Target</th>
                <th className="px-4 py-3 font-semibold">Current</th>
                <th className="px-4 py-3 font-semibold">Comp.</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F2]">
              {filtered.map((kw) => (
                <tr key={kw.id} className={kw.active ? "bg-white" : "bg-[#FAFAFA] opacity-60"}>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => updateKeyword(kw.id, { active: !kw.active })}
                      title={kw.active ? "Active (click to pause)" : "Paused (click to activate)"}
                      className="text-[#5C7A00] hover:opacity-80"
                    >
                      {kw.active ? (
                        <CheckCircle2 className="h-4 w-4 text-[#5C7A00]" />
                      ) : (
                        <Circle className="h-4 w-4 text-[#A1A1AA]" />
                      )}
                    </button>
                  </td>
                  <td className="px-4 py-3 min-w-[220px]">
                    <input
                      type="text"
                      value={kw.query}
                      onChange={(e) => updateKeyword(kw.id, { query: e.target.value })}
                      className="w-full rounded-[3px] border border-transparent hover:border-[#E4E4E7] focus:border-[#050505] bg-transparent px-1.5 py-1 font-medium text-[#050505] focus:outline-none"
                    />
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-[#333333]">
                    {kw.targetPage}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={kw.intent}
                      onChange={(e) =>
                        updateKeyword(kw.id, { intent: e.target.value as SearchIntent })
                      }
                      className="rounded-[3px] border border-[#E4E4E7] bg-white px-2 py-1 text-[11px]"
                    >
                      <option value="Commercial">Commercial</option>
                      <option value="Transactional">Transactional</option>
                      <option value="Informational">Informational</option>
                      <option value="Navigational">Navigational</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={kw.priority}
                      onChange={(e) =>
                        updateKeyword(kw.id, { priority: e.target.value as KeywordPriority })
                      }
                      className="rounded-[3px] border border-[#E4E4E7] bg-white px-2 py-1 text-[11px] font-semibold"
                    >
                      <option value="P1">P1</option>
                      <option value="P2">P2</option>
                      <option value="P3">P3</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={kw.monthlyVolume}
                      onChange={(e) => updateKeyword(kw.id, { monthlyVolume: e.target.value })}
                      className="w-20 rounded-[3px] border border-[#E4E4E7] px-2 py-1 text-[11px]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={kw.targetRank}
                      onChange={(e) =>
                        updateKeyword(kw.id, { targetRank: Number(e.target.value) || 1 })
                      }
                      className="w-14 rounded-[3px] border border-[#E4E4E7] px-2 py-1 text-[11px]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      placeholder="—"
                      value={kw.currentRank ?? ""}
                      onChange={(e) =>
                        updateKeyword(kw.id, {
                          currentRank: e.target.value ? Number(e.target.value) : null,
                        })
                      }
                      className="w-14 rounded-[3px] border border-[#E4E4E7] px-2 py-1 text-[11px]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={kw.competition}
                      onChange={(e) =>
                        updateKeyword(kw.id, { competition: e.target.value as CompetitionLevel })
                      }
                      className="rounded-[3px] border border-[#E4E4E7] bg-white px-2 py-1 text-[11px]"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteKeyword(kw.id)}
                      aria-label={`Delete ${kw.query}`}
                      className="rounded-[4px] p-1.5 text-[#777777] hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-sm text-[#777777]">
                    No keywords match your filter. Add a keyword above to start tracking.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
