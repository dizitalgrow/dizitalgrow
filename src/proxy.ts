import { NextResponse, type NextRequest } from "next/server";
import { resolveRedirect } from "@/lib/redirects";

/**
 * Sends mistyped and www addresses to the right page with a single 301.
 * The matcher only picks up addresses that look wrong, so normal page views
 * never wait for this code. Known old addresses are handled in next.config.ts.
 */
export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const target = resolveRedirect({ host: request.headers.get("host") ?? "", pathname, search });
  return target ? NextResponse.redirect(new URL(target, request.url), 301) : NextResponse.next();
}

export const config = {
  matcher: [
    // The whole www copy of the site
    { source: "/((?!_next/|api/).*)", has: [{ type: "host", value: "www.dizitalgrow.in" }] },
    // Capital letters
    "/((?!_next/|api/).*[A-Z].*)",
    // A trailing slash
    "/((?!_next/|api/).+)/",
    // .html, /index, encoded characters and stray punctuation at the end
    // (\x29 is ")", which the matcher syntax cannot hold as a plain character)
    "/((?!_next/|api/).*(?:\\.html?|/index|%[0-9A-Fa-f][0-9A-Fa-f]|[.,;:'\\x22\\x29\\x5d]))",
    // Old numbered blog pages, and ?page=1
    "/blog/page/:number",
    { source: "/blog", has: [{ type: "query", key: "page", value: "1" }] },
  ],
};
