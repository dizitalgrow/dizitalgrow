"use client";

import React from "react";
import { Code2 } from "lucide-react";
import type { SchemaSettings } from "@/lib/seo/seo-types";

interface SchemaTabProps {
  schema: SchemaSettings;
  baseUrl: string;
  onChange: (schema: SchemaSettings) => void;
}

export function SchemaTab({ schema, baseUrl, onChange }: SchemaTabProps) {
  function updateField<K extends keyof SchemaSettings>(key: K, value: SchemaSettings[K]) {
    onChange({ ...schema, [key]: value });
  }

  const cleanBase = baseUrl.replace(/\/+$/, "");
  const jsonPreview = {
    "@context": "https://schema.org",
    "@type": schema.organizationType,
    "@id": `${cleanBase}/#organization`,
    name: schema.name,
    alternateName: schema.alternateName || undefined,
    url: cleanBase,
    logo: schema.logoUrl || `${cleanBase}/android-chrome-512x512.png`,
    description: schema.description,
    foundingDate: schema.foundingDate || undefined,
    founder: schema.founderName ? { "@type": "Person", name: schema.founderName } : undefined,
    priceRange: schema.priceRange,
    email: schema.email,
    telephone: schema.telephone,
    serviceType: schema.serviceTypes,
    areaServed: schema.areaServed.map((area) => ({ "@type": "Place", name: area })),
    ...(schema.streetAddress || schema.city
      ? {
          address: {
            "@type": "PostalAddress",
            ...(schema.streetAddress ? { streetAddress: schema.streetAddress } : {}),
            ...(schema.city ? { addressLocality: schema.city } : {}),
            ...(schema.region ? { addressRegion: schema.region } : {}),
            ...(schema.postalCode ? { postalCode: schema.postalCode } : {}),
            addressCountry: schema.country || "IN",
          },
        }
      : {}),
    openingHours: schema.openingHours,
    sameAs: [...schema.sameAs, schema.googleBusinessProfileUrl].filter(Boolean),
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 rounded-[6px] border border-[#E4E4E7] bg-white p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <Code2 className="h-5 w-5 text-[#5C7A00] mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-[#050505]">
              Structured Data (JSON-LD) Configuration
            </h2>
            <p className="text-xs text-[#555555]">
              Emitted live in <code className="font-mono">&lt;script type=&quot;application/ld+json&quot;&gt;</code> for Google Rich Results and AI Knowledge Graphs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Schema Type
            </label>
            <select
              value={schema.organizationType}
              onChange={(e) =>
                updateField(
                  "organizationType",
                  e.target.value as SchemaSettings["organizationType"]
                )
              }
              className="w-full rounded-[4px] border border-[#D4D4D8] bg-white px-3 py-2 text-sm"
            >
              <option value="ProfessionalService">ProfessionalService</option>
              <option value="Organization">Organization</option>
              <option value="LocalBusiness">LocalBusiness</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Business Name
            </label>
            <input
              type="text"
              value={schema.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#222222] mb-1">
            Organization Description
          </label>
          <textarea
            rows={2}
            value={schema.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#222222] mb-1">
            Service Types Offered (comma-separated)
          </label>
          <textarea
            rows={2}
            value={schema.serviceTypes.join(", ")}
            onChange={(e) =>
              updateField(
                "serviceTypes",
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
            className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Price Range
            </label>
            <input
              type="text"
              value={schema.priceRange}
              onChange={(e) => updateField("priceRange", e.target.value)}
              placeholder="₹₹"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Currency
            </label>
            <input
              type="text"
              value={schema.currency}
              onChange={(e) => updateField("currency", e.target.value)}
              placeholder="INR"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Support Email
            </label>
            <input
              type="email"
              value={schema.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Phone (E.164)
            </label>
            <input
              type="text"
              value={schema.telephone}
              onChange={(e) => updateField("telephone", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Logo URL
            </label>
            <input
              type="url"
              value={schema.logoUrl}
              onChange={(e) => updateField("logoUrl", e.target.value)}
              placeholder="https://dizitalgrow.in/android-chrome-512x512.png"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Founding Year / Date
            </label>
            <input
              type="text"
              value={schema.foundingDate}
              onChange={(e) => updateField("foundingDate", e.target.value)}
              placeholder="e.g. 2024"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Founder Name
            </label>
            <input
              type="text"
              value={schema.founderName}
              onChange={(e) => updateField("founderName", e.target.value)}
              placeholder="Founder full name"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#222222] mb-1">
            Street Address
          </label>
          <input
            type="text"
            value={schema.streetAddress}
            onChange={(e) => updateField("streetAddress", e.target.value)}
            placeholder="Office / street address"
            className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-[#F0F0F2]">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              City
            </label>
            <input
              type="text"
              value={schema.city}
              onChange={(e) => updateField("city", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              State / Region
            </label>
            <input
              type="text"
              value={schema.region}
              onChange={(e) => updateField("region", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Postal Code
            </label>
            <input
              type="text"
              value={schema.postalCode}
              onChange={(e) => updateField("postalCode", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Country Code
            </label>
            <input
              type="text"
              value={schema.country}
              onChange={(e) => updateField("country", e.target.value)}
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#222222] mb-1">
            Serviced Areas (comma-separated)
          </label>
          <input
            type="text"
            value={schema.areaServed.join(", ")}
            onChange={(e) =>
              updateField(
                "areaServed",
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
            className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#222222] mb-1">
              Social &amp; Profile Links (one per line: LinkedIn, Facebook, X, YouTube, Clutch, GoodFirms)
            </label>
            <textarea
              rows={3}
              value={schema.sameAs.join("\n")}
              onChange={(e) =>
                updateField(
                  "sameAs",
                  e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean)
                )
              }
              placeholder="https://www.linkedin.com/company/dizitalgrow/&#10;https://www.instagram.com/dizitalgrow/"
              className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs font-mono"
            />
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Google Business Profile URL
              </label>
              <input
                type="url"
                value={schema.googleBusinessProfileUrl}
                onChange={(e) => updateField("googleBusinessProfileUrl", e.target.value)}
                placeholder="https://maps.google.com/..."
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">
                Opening Hours (e.g. Mo-Sa 10:00-19:00)
              </label>
              <input
                type="text"
                value={schema.openingHours.join(", ")}
                onChange={(e) =>
                  updateField(
                    "openingHours",
                    e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="w-full rounded-[4px] border border-[#D4D4D8] px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Live JSON-LD Preview */}
      <div className="lg:col-span-5 rounded-[6px] border border-[#E4E4E7] bg-[#0B0D10] p-5 text-white space-y-3 h-fit">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D5FF40]">
            Live JSON-LD Output
          </span>
          <span className="text-[11px] font-mono text-[#A1A1AA]">application/ld+json</span>
        </div>
        <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#E4E4E7] font-mono max-h-[540px]">
          {JSON.stringify(jsonPreview, null, 2)}
        </pre>
      </div>
    </div>
  );
}
