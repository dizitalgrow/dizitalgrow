"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bot,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Globe,
  LogOut,
  RotateCcw,
  Save,
  Shield,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { SeoSettings } from "@/lib/seo/seo-types";
import { DEFAULT_SEO_SETTINGS } from "@/lib/seo/seo-defaults";
import { KeywordsTab } from "./KeywordsTab";
import { GlobalMetadataTab } from "./GlobalMetadataTab";
import { PageSeoTab } from "./PageSeoTab";
import { AiSearchTab } from "./AiSearchTab";
import { SchemaTab } from "./SchemaTab";
import { RobotsSitemapsTab } from "./RobotsSitemapsTab";
import { ToolsHubTab } from "./ToolsHubTab";

type TabId =
  | "keywords"
  | "global"
  | "pages"
  | "ai"
  | "schema"
  | "robots"
  | "tools";

interface AdminSeoDashboardProps {
  initialSettings: SeoSettings;
  adminEmail: string;
}

export function AdminSeoDashboard({
  initialSettings,
  adminEmail,
}: AdminSeoDashboardProps) {
  const router = useRouter();
  const [settings, setSettings] = useState<SeoSettings>(initialSettings);
  const [activeTab, setActiveTab] = useState<TabId>("ai");
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function updateSettings(updater: (prev: SeoSettings) => SeoSettings) {
    setSettings((prev) => updater(prev));
    setIsDirty(true);
    setSaveMessage(null);
  }

  async function handleSave() {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        storage?: "sanity" | "filesystem" | "tmp";
        settings?: SeoSettings;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.settings) {
        setSaveMessage({
          type: "error",
          text: data.error || "Failed to save SEO settings.",
        });
        setIsSaving(false);
        return;
      }
      setSettings(data.settings);
      setIsDirty(false);
      setSaveMessage({
        type: "success",
        text:
          data.storage === "tmp"
            ? "Synced to active serverless instance (/tmp). Note: Add SANITY_API_TOKEN in Vercel Environment Variables so edits persist permanently across all serverless instances & redeploys."
            : "Saved & synced live metadata, JSON-LD schema, sitemap.xml, robots.txt, and /llms.txt.",
      });
    } catch {
      setSaveMessage({
        type: "error",
        text: "Network error while saving settings.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  function handleLoadDefaults() {
    setSettings((prev) => ({
      ...DEFAULT_SEO_SETTINGS,
      global: {
        ...DEFAULT_SEO_SETTINGS.global,
        googleVerification: prev.global.googleVerification || DEFAULT_SEO_SETTINGS.global.googleVerification,
        bingVerification: prev.global.bingVerification || DEFAULT_SEO_SETTINGS.global.bingVerification,
      },
      schema: {
        ...DEFAULT_SEO_SETTINGS.schema,
        streetAddress: prev.schema.streetAddress || DEFAULT_SEO_SETTINGS.schema.streetAddress,
        postalCode: prev.schema.postalCode || DEFAULT_SEO_SETTINGS.schema.postalCode,
        founderName: prev.schema.founderName || DEFAULT_SEO_SETTINGS.schema.founderName,
        googleBusinessProfileUrl:
          prev.schema.googleBusinessProfileUrl || DEFAULT_SEO_SETTINGS.schema.googleBusinessProfileUrl,
      },
    }));
    setIsDirty(true);
    setSaveMessage({
      type: "success",
      text: "Loaded all 34 pages, 23-keyword India plan, 15 AI bots, and factual FAQs. Click 'Save & Sync Live Site' to publish to Sanity.",
    });
  }

  const tabs: { id: TabId; label: string; count?: number; icon: React.ReactNode }[] = [
    {
      id: "keywords",
      label: "Keyword Rankings",
      count: settings.keywords.length,
      icon: <TrendingUp className="h-3.5 w-3.5" />,
    },
    {
      id: "global",
      label: "Global Metadata",
      icon: <Globe className="h-3.5 w-3.5" />,
    },
    {
      id: "pages",
      label: "Page SEO Studio",
      count: settings.pages.length,
      icon: <FileText className="h-3.5 w-3.5" />,
    },
    {
      id: "ai",
      label: "AI Search (GEO)",
      icon: <Bot className="h-3.5 w-3.5" />,
    },
    {
      id: "schema",
      label: "Schema (JSON-LD)",
      icon: <Code2 className="h-3.5 w-3.5" />,
    },
    {
      id: "robots",
      label: "Robots & Sitemaps",
      icon: <Shield className="h-3.5 w-3.5" />,
    },
    {
      id: "tools",
      label: "Free Tools Hub",
      icon: <Wrench className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FAFAFA] text-[#050505] flex flex-col lg:flex-row">
      {/* Sticky Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[#050505] text-white flex flex-col justify-between p-5 lg:h-screen lg:sticky lg:top-0 lg:overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2.5 focus-cyber rounded-[4px]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#D5FF40] text-[#050505] font-bold text-xs">
                DG
              </span>
              <div>
                <p className="text-sm font-bold leading-none">DizitalGrow</p>
                <p className="text-[10px] text-[#A1A1AA] mt-1">SEO &amp; AI Admin</p>
              </div>
            </Link>
            <span className="rounded-[3px] bg-[#D5FF40]/15 border border-[#D5FF40]/30 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#D5FF40]">
              ADMIN
            </span>
          </div>

          <nav aria-label="SEO Studio Sections" className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A] px-2.5 mb-2">
              Search &amp; AI Console
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-[4px] px-3 py-2.5 text-xs font-semibold transition-colors text-left focus-cyber ${
                      isActive
                        ? "bg-[#D5FF40] text-[#050505] font-bold"
                        : "text-[#D4D4D8] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="shrink-0">{tab.icon}</span>
                      <span className="truncate">{tab.label}</span>
                    </span>
                    {typeof tab.count === "number" && (
                      <span
                        className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-[#050505] text-[#D5FF40]"
                            : "bg-white/10 text-[#D4D4D8]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="space-y-1.5 pt-3 border-t border-white/10">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A] px-2.5 mb-1">
              Live Endpoints
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1">
              {[
                { label: "/sitemap.xml", href: "/sitemap.xml" },
                { label: "/robots.txt", href: "/robots.txt" },
                { label: "/llms.txt", href: "/llms.txt" },
                { label: "/llms-full.txt", href: "/llms-full.txt" },
              ].map((ep) => (
                <a
                  key={ep.href}
                  href={ep.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[4px] px-2.5 py-1.5 text-xs font-mono text-[#D4D4D8] hover:bg-white/10 hover:text-white focus-cyber"
                >
                  <span className="truncate">{ep.label}</span>
                  <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 mt-5 border-t border-white/10 space-y-3">
          <div className="rounded-[4px] bg-white/5 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">Signed in as</p>
            <p className="text-xs font-medium text-white truncate mt-0.5">{adminEmail}</p>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/15 px-3 py-2 text-xs font-semibold text-[#E4E4E7] hover:bg-white/10 focus-cyber"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content (Right-side scrollable area) */}
      <div className="flex-1 min-w-0 flex flex-col lg:h-screen lg:overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-[#E4E4E7] bg-white px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-lg font-bold text-[#050505]">
                DizitalGrow Technical SEO &amp; AI Search Studio
              </h1>
              <p className="text-xs text-[#555555]">
                {settings.global.baseUrl} &bull; Last synced:{" "}
                <span suppressHydrationWarning>
                  {new Intl.DateTimeFormat("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Kolkata",
                  }).format(new Date(settings.updatedAt))}{" "}
                  IST
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isDirty && (
                <span className="rounded-[4px] bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  Unsaved changes
                </span>
              )}

              <button
                type="button"
                onClick={handleLoadDefaults}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-semibold text-[#333333] hover:bg-[#F4F4F5]"
                title="Load updated 34 pages, 23 keywords, 15 AI bots, and factual FAQs while keeping your verification tokens"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Load Recommended Defaults
              </button>

              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-semibold text-[#050505] hover:bg-[#F4F4F5] focus-cyber"
              >
                View Site
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#050505] px-4 py-2 text-xs font-semibold text-[#D5FF40] hover:bg-[#1A1A1A] disabled:opacity-60 focus-cyber"
              >
                <Save className="h-3.5 w-3.5" />
                {isSaving ? "Saving & Syncing..." : "Save & Sync Live Site"}
              </button>
            </div>
          </div>
        </header>

        {/* Save Status Banner */}
        {saveMessage && (
          <div className="px-5 pt-4">
            <div
              role="status"
              className={`flex items-center gap-2 rounded-[6px] border px-4 py-2.5 text-xs font-medium ${
                saveMessage.type === "success"
                  ? "border-[#5C7A00]/30 bg-[#F7FCEB] text-[#3F5700]"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {saveMessage.type === "success" && (
                <CheckCircle2 className="h-4 w-4 text-[#5C7A00] shrink-0" />
              )}
              <span>{saveMessage.text}</span>
            </div>
          </div>
        )}

        {/* Active Tab Content */}
        <div className="p-5 flex-1">
          {activeTab === "keywords" && (
            <KeywordsTab
              keywords={settings.keywords}
              pages={settings.pages.map((p) => ({ path: p.path, label: p.label }))}
              onChange={(keywords) => updateSettings((prev) => ({ ...prev, keywords }))}
            />
          )}

          {activeTab === "global" && (
            <GlobalMetadataTab
              global={settings.global}
              onChange={(global) => updateSettings((prev) => ({ ...prev, global }))}
            />
          )}

          {activeTab === "pages" && (
            <PageSeoTab
              pages={settings.pages}
              baseUrl={settings.global.baseUrl}
              onChange={(pages) => updateSettings((prev) => ({ ...prev, pages }))}
            />
          )}

          {activeTab === "ai" && (
            <AiSearchTab
              aiSearch={settings.aiSearch}
              baseUrl={settings.global.baseUrl}
              onChange={(aiSearch) => updateSettings((prev) => ({ ...prev, aiSearch }))}
            />
          )}

          {activeTab === "schema" && (
            <SchemaTab
              schema={settings.schema}
              baseUrl={settings.global.baseUrl}
              onChange={(schema) => updateSettings((prev) => ({ ...prev, schema }))}
            />
          )}

          {activeTab === "robots" && (
            <RobotsSitemapsTab
              robots={settings.robots}
              bots={settings.aiSearch.bots}
              globalIngestionEnabled={settings.aiSearch.globalIngestionEnabled}
              baseUrl={settings.global.baseUrl}
              onChange={(robots) => updateSettings((prev) => ({ ...prev, robots }))}
            />
          )}

          {activeTab === "tools" && <ToolsHubTab baseUrl={settings.global.baseUrl} />}
        </div>
      </div>
    </div>
  );
}
