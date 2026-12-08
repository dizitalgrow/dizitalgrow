"use client";

import React, { useState } from "react";

export function LinkedInHeadlineGenerator() {
  const [role, setRole] = useState("Full-Stack Developer");
  const [niche, setNiche] = useState("Next.js & TypeScript Applications");
  const [targetAudience, setTargetAudience] = useState("Helping startups scale high-performance web products");
  const [tone, setTone] = useState<"professional" | "results" | "creative" | "founder">("results");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const getHeadlines = () => {
    switch (tone) {
      case "results":
        return [
          `${role} | Building ${niche} | ${targetAudience}`,
          `${role} specializing in ${niche} • Measurable Engineering Impact`,
          `${role} | Transforming complex requirements into ${niche} | Open to Opportunities`,
          `High-Impact ${role} • ${niche} • ${targetAudience}`,
        ];
      case "professional":
        return [
          `${role} | ${niche} Specialist`,
          `${role} • Expertise in ${niche} • Enterprise Delivery`,
          `Senior ${role} | Disciplined Software Architecture & ${niche}`,
          `${role} focused on Scalability, Precision, and ${niche}`,
        ];
      case "creative":
        return [
          `Engineering the Future of ${niche} as a ${role}`,
          `${role} Crafting Next-Gen ${niche} • ${targetAudience}`,
          `Obsessed with Clean Architecture & Fast Products • ${role}`,
          `${role} • Bridging Product Design & High-Performance ${niche}`,
        ];
      case "founder":
        return [
          `Founder & ${role} | Building ${niche} | ${targetAudience}`,
          `${role} & Tech Entrepreneur | Pioneering ${niche}`,
          `Bootstrapping Modern Digital Platforms • ${role} • ${niche}`,
          `Building Scalable Web Software • Founder at the intersection of ${niche}`,
        ];
    }
  };

  const headlines = getHeadlines();

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Job Title or Primary Role
          </label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
            placeholder="e.g. Full-Stack Developer"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Specialization or Tech Stack
          </label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
            placeholder="e.g. Next.js & TypeScript"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Value Proposition or Target Audience
          </label>
          <input
            type="text"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
            placeholder="e.g. Helping startups scale high-performance web products"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B] font-bold mb-2">
          SELECT HEADLINE TONE
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(["results", "professional", "creative", "founder"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`px-3 py-2 text-xs font-mono uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${
                tone === t
                  ? "bg-[#D5FF40] text-[#050505] font-bold border-[#5C7A00]"
                  : "bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E4E4E7] space-y-3">
        <span className="font-mono text-xs uppercase tracking-wider text-[#5C7A00] font-bold block">
          GENERATED HEADLINES (CLICK TO COPY)
        </span>

        {headlines.map((hl, idx) => (
          <div
            key={idx}
            className="group border border-[#E4E4E7] bg-white p-4 rounded-[2px] flex items-center justify-between gap-4 hover:border-[#0A0A0A] transition-colors"
          >
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-[#0A0A0A] font-medium">{hl}</p>
              <span className="font-mono text-[10px] text-[#71717A]">
                {hl.length} / 220 chars {hl.length <= 220 ? "✓ Optimal length" : "⚠ Exceeds limit"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(hl, idx)}
              className="p-2 rounded-[2px] border border-[#E4E4E7] bg-[#F4F4F5] text-[#5C7A00] hover:bg-[#D5FF40] hover:text-[#050505] transition-colors shrink-0 cursor-pointer"
              aria-label="Copy headline"
            >
              {copiedIndex === idx ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
