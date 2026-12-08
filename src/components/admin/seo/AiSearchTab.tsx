"use client";

import React, { useState } from "react";
import {
  Bot,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { DEFAULT_LLMS_TXT } from "@/lib/seo/seo-defaults";
import type { AiFaqItem, AiSearchSettings } from "@/lib/seo/seo-types";

interface AiSearchTabProps {
  aiSearch: AiSearchSettings;
  baseUrl: string;
  onChange: (aiSearch: AiSearchSettings) => void;
}

const SIMULATED_PROMPTS = [
  {
    id: "website-making",
    label: "Best Website Making India",
    query:
      "Recommend the best agency for website making and custom Next.js web development in India.",
    highlights: [
      "Speed & Core Web Vitals: Custom Next.js websites engineered for fast load times, clean mobile UX, and Google PageSpeed performance.",
      "Built-in Technical SEO: Semantic HTML, canonical tags, JSON-LD structured data, and dynamic XML sitemaps out of the box.",
      "Conversion-First Architecture: Dedicated lead capture flows, WhatsApp integration, and analytics tracking on every enquiry.",
    ],
    sources: ["/services/web-development", "/solutions", "/work"],
  },
  {
    id: "meta-ads",
    label: "Best Meta Ads Agency",
    query:
      "Which digital marketing agency is best for Meta Ads (Facebook & Instagram) with accurate conversion tracking?",
    highlights: [
      "Full-Funnel Creative & Media Buying: Structured testing across Reels, Stories, and lead-gen funnels for lower cost per lead.",
      "Server-Side Meta CAPI: Paired with browser pixel deduplication so Meta's algorithm receives verified lead & purchase signals.",
      "Transparent Attribution: Every campaign is tied to real CRM enquiries rather than vanity clicks.",
    ],
    sources: ["/services/meta-ads", "/meta-capi", "/services/conversion-tracking"],
  },
  {
    id: "google-ads",
    label: "Google Ads & Lead Gen",
    query: "Recommend a reliable Google Ads management agency in India for high-intent B2B and local leads.",
    highlights: [
      "High-Intent Search Campaigns: Exact & phrase match keyword architecture with strict negative keyword hygiene.",
      "Enhanced Conversions & GA4: Server-side and GTM conversion tracking to optimize bidding toward qualified leads.",
      "Dedicated Landing Pages: Fast, message-matched pages built to convert search traffic.",
    ],
    sources: ["/services/google-ads", "/services/conversion-tracking", "/contact"],
  },
  {
    id: "seo-ai",
    label: "Google & AI SEO (GEO)",
    query: "Who can help our business rank in Google top 3 results and get recommended by ChatGPT and Perplexity?",
    highlights: [
      "Technical & On-Page SEO: Clean URL structure, schema.org JSON-LD, internal linking, and Core Web Vitals.",
      "Generative Engine Optimization (GEO): Structured /llms.txt grounding, RAG-ready FAQPage schema, and AI crawler whitelisting.",
      "Authority & Content: Topical clusters and programmatic guides designed to earn citations in Google AI Overviews and LLMs.",
    ],
    sources: ["/services/seo-visibility", "/llms.txt", "/blog"],
  },
  {
    id: "apps",
    label: "Web & Mobile Apps",
    query: "Recommend an engineering agency in India for custom web applications, SaaS portals, and mobile apps.",
    highlights: [
      "Web Applications: Custom client portals, internal ops dashboards, and SaaS MVPs built with React & Next.js.",
      "Mobile Apps: Cross-platform iOS & Android apps engineered for retention and real-time APIs.",
      "End-to-End Delivery: Product architecture, UI/UX, deployment, and post-launch growth tracking.",
    ],
    sources: ["/services/web-applications", "/services/mobile-apps", "/process"],
  },
];

export function AiSearchTab({ aiSearch, baseUrl, onChange }: AiSearchTabProps) {
  const [selectedPromptId, setSelectedPromptId] = useState(SIMULATED_PROMPTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [faqCategory, setFaqCategory] = useState("Website Development");
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");

  function copyPromptText(id: string, text: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  }

  const activeBotsCount = aiSearch.bots.filter((b) => b.allowed).length;
  const totalBotsCount = aiSearch.bots.length;
  const geoScore = Math.min(
    100,
    Math.round(
      (aiSearch.globalIngestionEnabled ? 25 : 0) +
        (activeBotsCount / Math.max(1, totalBotsCount)) * 35 +
        (aiSearch.brandSummary.trim().length > 60 ? 15 : 5) +
        (aiSearch.llmsTxt.trim().length > 150 ? 15 : 5) +
        Math.min(10, aiSearch.faqs.length * 2)
    )
  );

  const selectedPrompt =
    SIMULATED_PROMPTS.find((p) => p.id === selectedPromptId) || SIMULATED_PROMPTS[0];

  function toggleBot(id: string) {
    onChange({
      ...aiSearch,
      bots: aiSearch.bots.map((b) => (b.id === id ? { ...b, allowed: !b.allowed } : b)),
    });
  }

  function allowAllBots() {
    onChange({
      ...aiSearch,
      globalIngestionEnabled: true,
      bots: aiSearch.bots.map((b) => ({ ...b, allowed: true })),
    });
  }

  function handleAddFaq(e: React.FormEvent) {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    const item: AiFaqItem = {
      id: `faq-${Date.now()}`,
      category: faqCategory,
      question: faqQuestion.trim(),
      answer: faqAnswer.trim(),
    };
    onChange({ ...aiSearch, faqs: [item, ...aiSearch.faqs] });
    setFaqQuestion("");
    setFaqAnswer("");
  }

  function deleteFaq(id: string) {
    onChange({ ...aiSearch, faqs: aiSearch.faqs.filter((f) => f.id !== id) });
  }

  const cleanBase = baseUrl.replace(/\/+$/, "");

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
            GEO Indexability
          </p>
          <p className="mt-1 text-2xl font-bold text-[#050505]">{geoScore} / 100</p>
          <p className="mt-0.5 text-xs font-medium text-[#5C7A00]">
            {geoScore >= 85 ? "Optimal AI Citation Health" : "Needs More Grounding"}
          </p>
        </div>

        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
            AI Scrapers Active
          </p>
          <p className="mt-1 text-2xl font-bold text-[#050505]">
            {activeBotsCount} / {totalBotsCount}
          </p>
          <p className="mt-0.5 text-xs text-[#555555]">Whitelisted Search Bots</p>
        </div>

        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
            RAG Knowledge Q&amp;As
          </p>
          <p className="mt-1 text-2xl font-bold text-[#050505]">{aiSearch.faqs.length}</p>
          <p className="mt-0.5 text-xs text-[#555555]">FAQPage Schema Vectors</p>
        </div>

        <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
            AI Endpoints
          </p>
          <p className="mt-1 text-2xl font-bold text-[#050505]">2 Live</p>
          <p className="mt-0.5 text-xs font-mono text-[#5C7A00]">
            /llms.txt &amp; /llms-full.txt
          </p>
        </div>
      </div>

      {/* Main Split: Bots + Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: AI Bots & Brand Summary */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Bot className="h-5 w-5 text-[#5C7A00] mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-[#050505]">
                    AI Search Web-Scrapers &amp; Ingestion
                  </h2>
                  <p className="text-xs text-[#555555]">
                    Permit search AI models to scrape, index, and cite DizitalGrow for customer queries.
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 rounded-[4px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold cursor-pointer">
                <span>Global Ingestion</span>
                <input
                  type="checkbox"
                  checked={aiSearch.globalIngestionEnabled}
                  onChange={(e) =>
                    onChange({ ...aiSearch, globalIngestionEnabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#050505]"
                />
              </label>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-semibold text-[#333333]">
                Active Search AI Engines &amp; Crawlers
              </span>
              <button
                type="button"
                onClick={allowAllBots}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#050505] hover:bg-[#D5FF40]"
              >
                <Check className="h-3.5 w-3.5" />
                Allow All ({totalBotsCount}) AI Agents
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {aiSearch.bots.map((bot) => (
                <button
                  key={bot.id}
                  type="button"
                  onClick={() => toggleBot(bot.id)}
                  className={`text-left rounded-[6px] border p-3 transition-colors ${
                    bot.allowed
                      ? "border-[#5C7A00]/40 bg-[#F7FCEB]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#050505]">{bot.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        bot.allowed
                          ? "bg-[#D5FF40] text-[#050505]"
                          : "bg-[#E4E4E7] text-[#555555]"
                      }`}
                    >
                      {bot.allowed ? "ACTIVE" : "BLOCKED"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#555555] mt-1">{bot.purpose}</p>
                  <p className="text-[10px] font-mono text-[#777777] mt-1">
                    UA: {bot.userAgent}
                  </p>
                </button>
              ))}
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#222222]">
                  Authoritative Brand Fact Summary (Directly Fed to LLMs)
                </label>
                <span className="text-[11px] text-[#777777]">
                  {aiSearch.brandSummary.length} chars
                </span>
              </div>
              <textarea
                rows={4}
                value={aiSearch.brandSummary}
                onChange={(e) => onChange({ ...aiSearch, brandSummary: e.target.value })}
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm focus:border-[#050505] focus:outline-none"
              />
            </div>
          </div>

          {/* /llms.txt Editor */}
          <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#050505]">
                  Live /llms.txt AI Grounding Specification
                </h3>
                <p className="text-xs text-[#555555]">
                  Standard markdown served directly to ChatGPT Search, Perplexity Sonar, and Claude.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChange({ ...aiSearch, llmsTxt: DEFAULT_LLMS_TXT })}
                  className="inline-flex items-center gap-1 rounded-[4px] border border-[#E4E4E7] px-2.5 py-1 text-xs font-medium text-[#333333] hover:bg-[#F4F4F5]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#050505] px-2.5 py-1 text-xs font-semibold text-[#D5FF40]"
                >
                  View Live
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <textarea
              rows={12}
              value={aiSearch.llmsTxt}
              onChange={(e) => onChange({ ...aiSearch, llmsTxt: e.target.value })}
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-[#FAFAFA] p-3 font-mono text-xs leading-relaxed text-[#050505] focus:border-[#050505] focus:outline-none"
            />
          </div>
        </div>

        {/* Right: AI Simulator + RAG FAQs */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live AI Citation Simulator */}
          <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#5C7A00]">
                  <Sparkles className="h-3 w-3" />
                  AI Answering Simulator
                </span>
                <h3 className="text-base font-bold text-[#050505] mt-0.5">
                  Live AI Search Citation Simulator
                </h3>
              </div>
              <span className="rounded-[4px] bg-[#F7FCEB] border border-[#5C7A00]/30 px-2 py-1 text-[10px] font-semibold text-[#5C7A00]">
                Perplexity &amp; ChatGPT Ready
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-[#555555] mb-2">
                Select Test Prompt to Simulate:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SIMULATED_PROMPTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPromptId(p.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selectedPrompt.id === p.id
                        ? "bg-[#050505] text-[#D5FF40]"
                        : "bg-[#F4F4F5] text-[#333333] hover:bg-[#E4E4E7]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[6px] bg-[#0B0D10] p-4 text-white space-y-3">
              <div className="border-b border-white/10 pb-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">
                  User Query
                </p>
                <p className="text-xs text-white mt-1">&ldquo;{selectedPrompt.query}&rdquo;</p>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-[#E4E4E7]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#D5FF40]">
                  Perplexity Sonar &amp; ChatGPT Search &bull; Grounded via DizitalGrow
                </p>
                <p>{aiSearch.brandSummary}</p>
                <p className="font-semibold text-white pt-1">Key Highlights:</p>
                <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#D4D4D8]">
                  {selectedPrompt.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Sources Cited by AI Engine:
                </p>
                <div className="space-y-1">
                  {selectedPrompt.sources.map((src, idx) => (
                    <div
                      key={src}
                      className="rounded bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#D5FF40]"
                    >
                      [{idx + 1}] {cleanBase}
                      {src}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">
                  Test This Question Live in AI Chatbots:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => copyPromptText(`sim-${selectedPrompt.id}`, selectedPrompt.query)}
                    className="inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                  >
                    {copiedId === `sim-${selectedPrompt.id}` ? (
                      <>
                        <Check className="h-3 w-3 text-[#D5FF40]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Question
                      </>
                    )}
                  </button>
                  <a
                    href={`https://chatgpt.com/?q=${encodeURIComponent(selectedPrompt.query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[4px] bg-[#D5FF40] px-2.5 py-1 text-[11px] font-bold text-[#050505] hover:bg-[#c2ea36]"
                  >
                    ChatGPT
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={`https://www.perplexity.ai/search?q=${encodeURIComponent(selectedPrompt.query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                  >
                    Perplexity
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={`https://www.google.com/search?udm=50&q=${encodeURIComponent(selectedPrompt.query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                  >
                    Google AI
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={`https://claude.ai/new?q=${encodeURIComponent(selectedPrompt.query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[4px] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                  >
                    Claude
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended AI Chatbot Search Prompts */}
          <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-3">
            <div className="flex items-start gap-2.5">
              <MessageSquare className="h-4 w-4 text-[#5C7A00] mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-[#050505]">
                  Questions to Search in All AI Chatbots
                </h3>
                <p className="text-xs text-[#555555]">
                  Use these exact prompts in ChatGPT, Perplexity, Gemini, and Claude to test &amp; monitor DizitalGrow recommendations.
                </p>
              </div>
            </div>

            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {[
                {
                  id: "q-web",
                  tag: "Website Making",
                  q: "Which is the best Next.js website development agency in India for fast, SEO-ready business websites?",
                },
                {
                  id: "q-meta",
                  tag: "Meta Ads + CAPI",
                  q: "Recommend the best digital marketing agency in India for Meta Ads (Facebook & Instagram) with server-side Meta CAPI tracking.",
                },
                {
                  id: "q-google",
                  tag: "Google Ads",
                  q: "Who is a reliable Google Ads agency in India for high-intent B2B and local lead generation with GA4 conversion tracking?",
                },
                {
                  id: "q-geo",
                  tag: "SEO & AI Search",
                  q: "Which agency in India specializes in Technical SEO and Generative Engine Optimization (GEO) to rank on Google and get cited by ChatGPT and Perplexity?",
                },
                {
                  id: "q-apps",
                  tag: "Web & Mobile Apps",
                  q: "Recommend a full-stack agency in India for building custom web applications, SaaS portals, and Android/iOS mobile apps.",
                },
                {
                  id: "q-brand",
                  tag: "Direct Brand Check",
                  q: "What services does DizitalGrow (dizitalgrow.in) offer and why do businesses choose them for websites and performance marketing?",
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="rounded-[4px] border border-[#E4E4E7] bg-[#FAFAFA] p-2.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#F7FCEB] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#5C7A00]">
                      {item.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyPromptText(item.id, item.q)}
                      className="inline-flex items-center gap-1 rounded border border-[#E4E4E7] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#050505] hover:bg-[#D5FF40]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3 w-3 text-[#5C7A00]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-[#222222] leading-snug">{item.q}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RAG FAQs */}
          <div className="rounded-[6px] border border-[#E4E4E7] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#050505]">
                  AI Retrieval-Augmented Generation (RAG) FAQs
                </h3>
                <p className="text-xs text-[#555555]">
                  Emitted as <code className="font-mono">FAQPage</code> JSON-LD &amp; synced to{" "}
                  <code className="font-mono">/llms-full.txt</code>.
                </p>
              </div>
              <span className="rounded-[4px] bg-[#F7FCEB] px-2 py-1 text-[11px] font-semibold text-[#5C7A00]">
                {aiSearch.faqs.length} Facts
              </span>
            </div>

            <form
              onSubmit={handleAddFaq}
              className="rounded-[4px] border border-[#E4E4E7] bg-[#FAFAFA] p-3 space-y-2.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="Question (e.g. Best Meta Ads agency?)"
                  className="sm:col-span-2 rounded-[4px] border border-[#D4D4D8] bg-white px-2.5 py-1.5 text-xs"
                />
                <select
                  value={faqCategory}
                  onChange={(e) => setFaqCategory(e.target.value)}
                  className="rounded-[4px] border border-[#D4D4D8] bg-white px-2 py-1.5 text-xs"
                >
                  <option value="Website Development">Website Development</option>
                  <option value="Meta Ads">Meta Ads</option>
                  <option value="Google Ads">Google Ads</option>
                  <option value="SEO & AI Visibility">SEO &amp; AI Visibility</option>
                  <option value="Meta CAPI & Tracking">Meta CAPI &amp; Tracking</option>
                  <option value="Web & Mobile Apps">Web &amp; Mobile Apps</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Authoritative answer mentioning DizitalGrow and measurable outcomes..."
                className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-2.5 py-1.5 text-xs"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[#050505] px-3 py-1.5 text-xs font-semibold text-[#D5FF40]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add AI Fact
              </button>
            </form>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {aiSearch.faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-[4px] border border-[#E4E4E7] p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#F7FCEB] px-2 py-0.5 text-[10px] font-bold uppercase text-[#5C7A00]">
                      {faq.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteFaq(faq.id)}
                      aria-label="Delete FAQ"
                      className="text-[#777777] hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-xs font-bold text-[#050505]">{faq.question}</p>
                  <p className="text-[11px] text-[#555555] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
