import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/seo/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { ok: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!isAdminConfigured()) {
      return NextResponse.json(
        { ok: false, error: "Sign-in is off. Set ADMIN_PASSWORD in the hosting settings." },
        { status: 503 }
      );
    }

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { ok: false, error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email.toLowerCase());
    const response = NextResponse.json({ ok: true, email: email.toLowerCase() });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process login request." },
      { status: 400 }
    );
  }
}
