import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/seo/auth";
import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";
import { AdminSeoDashboard } from "@/components/admin/seo/AdminSeoDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SEO & AI Search Admin | DizitalGrow",
  robots: { index: false, follow: false },
};

export default async function AdminSeoPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login");
  }

  const settings = await getDynamicSeoSettings();

  return <AdminSeoDashboard initialSettings={settings} adminEmail={session.email} />;
}
