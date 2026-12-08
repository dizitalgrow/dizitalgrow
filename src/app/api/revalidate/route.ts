import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * On-demand revalidation for Sanity content.
 *
 * Sanity webhook setup (sanity.io/manage -> API -> Webhooks):
 *   URL:     https://dizitalgrow.in/api/revalidate
 *   Trigger: create, update, delete   Filter: _type in ["post", "author", "siteSettings", "testimonial"]
 *   Projection: {_type, "slug": slug.current}
 *   HTTP header: Authorization: Bearer <SANITY_REVALIDATE_SECRET>
 *
 * Set SANITY_REVALIDATE_SECRET in the hosting environment. Without it the route refuses every call.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const auth = request.headers.get("authorization") || "";
  const provided = auth.startsWith("Bearer ") ? auth.slice(7) : request.nextUrl.searchParams.get("secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  let body: { _type?: string; slug?: string } = {};
  try {
    body = await request.json();
  } catch {
    // An empty body still revalidates the shared tags below
  }

  const tags = new Set<string>();
  switch (body._type) {
    case "author":
      tags.add("sanity-authors");
      tags.add("sanity-posts");
      if (body.slug) tags.add(`sanity-author-${body.slug}`);
      break;
    case "siteSettings":
      tags.add("sanity-site-settings");
      break;
    case "testimonial":
      tags.add("sanity-testimonials");
      break;
    default:
      tags.add("sanity-posts");
      tags.add("sanity-categories");
      if (body.slug) tags.add(`sanity-post-${body.slug}`);
  }

  for (const tag of tags) revalidateTag(tag, "max");
  if (body._type === "post" || !body._type) revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true, tags: [...tags], now: Date.now() });
}
