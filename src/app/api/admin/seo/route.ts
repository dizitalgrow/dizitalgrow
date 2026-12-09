import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/lib/seo/auth";
import { getDynamicSeoSettings, saveDynamicSeoSettings } from "@/lib/seo/dynamic-seo";
import type { SeoSettings } from "@/lib/seo/seo-types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getDynamicSeoSettings();
  return NextResponse.json({ ok: true, settings });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { settings?: SeoSettings };
    if (!body?.settings) {
      return NextResponse.json({ error: "Missing settings payload." }, { status: 400 });
    }

    const { settings: saved, storage } = await saveDynamicSeoSettings(body.settings);

    // Revalidate root layout, sitemap, robots, llms endpoints, and all configured pages
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
    revalidatePath("/robots.txt");
    revalidatePath("/llms.txt");
    revalidatePath("/llms-full.txt");
    revalidatePath("/services");
    revalidatePath("/services/[slug]", "page");
    revalidatePath("/solutions/[slug]", "page");
    revalidatePath("/industries/[slug]", "page");
    revalidatePath("/meta-capi");

    for (const page of saved.pages) {
      if (page.path) {
        revalidatePath(page.path);
      }
    }

    return NextResponse.json({
      ok: true,
      storage,
      settings: saved,
      syncedAt: saved.updatedAt,
    });
  } catch (error) {
    console.error("[admin/seo] Save failed:", error);
    return NextResponse.json(
      { error: "Failed to save SEO settings." },
      { status: 500 }
    );
  }
}
