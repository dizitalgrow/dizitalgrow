"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid credentials. Please try again.");
        setIsLoading(false);
        return;
      }

      router.push("/admin-seo");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#050505] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[960px] rounded-[16px] border border-[#E4E4E7] bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Showcase Panel */}
        <div className="bg-[#FAFAFA] border-b md:border-b-0 md:border-r border-[#E4E4E7] p-7 sm:p-10 flex flex-col justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#333333] hover:border-[#050505] hover:text-[#050505] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>

          <div className="my-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-[#050505]">
              DizitalGrow SEO Platform
            </h1>
            <p className="mt-2 text-sm text-[#555555] max-w-[300px] mx-auto leading-relaxed">
              The secure portal for managing your Google SEO, AI Search (GEO), and structured data.
            </p>

            {/* Clean Framed Brand Card */}
            <div className="mt-7 mx-auto max-w-[290px] rounded-[12px] border border-[#E4E4E7] bg-white p-5">
              <div className="rounded-[8px] bg-[#050505] p-6 text-left">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#D5FF40] text-[#050505] font-bold text-sm">
                    DG
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D5FF40]">
                    SEO &amp; GEO
                  </span>
                </div>
                <p className="mt-5 text-lg font-bold tracking-tight text-white">
                  DizitalGrow
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Websites &bull; Meta Ads &bull; Google Ads &bull; AI SEO
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-[11px] text-[#888888]">
            Protected Admin Workspace
          </div>
        </div>

        {/* Right Sign-In Panel */}
        <div className="p-7 sm:p-10 flex flex-col justify-between bg-white">
          <div className="my-auto">
            <div className="text-center mb-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#050505] text-[#D5FF40] font-bold text-xs">
                  DG
                </span>
                <span className="text-base font-bold tracking-tight text-[#050505]">
                  DizitalGrow
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#050505]">
                Welcome Back
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Sign in to continue to SEO &amp; AI Dashboard
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-[6px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-[#222222] mb-1.5"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#888888]" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter the email"
                    className="w-full rounded-[6px] border border-[#D4D4D8] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#050505] placeholder:text-[#9CA3AF] focus:border-[#050505] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-[#222222] mb-1.5"
                >
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#888888]" />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-[6px] border border-[#D4D4D8] bg-white pl-10 pr-10 py-2.5 text-sm text-[#050505] placeholder:text-[#9CA3AF] focus:border-[#050505] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#777777] hover:text-[#050505]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full rounded-[6px] bg-[#050505] px-4 py-2.5 text-sm font-semibold text-[#D5FF40] transition-colors hover:bg-[#1A1A1A] disabled:opacity-60"
              >
                {isLoading ? "Signing in..." : "Sign In To Dashboard"}
              </button>
            </form>
          </div>

          <p className="mt-8 text-center text-[11px] text-[#888888]">
            &copy; {new Date().getFullYear()} DizitalGrow. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
