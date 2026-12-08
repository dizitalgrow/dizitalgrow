import { NextResponse } from "next/server";
import { buildLlmsFullTxt, getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getDynamicSeoSettings();
  return new NextResponse(buildLlmsFullTxt(settings), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
