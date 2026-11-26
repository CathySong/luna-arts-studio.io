import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requested = request.nextUrl.searchParams.get("next") || "/parent";
  const next = requested.startsWith("/") && !requested.startsWith("//") ? requested : "/parent";
  if (!code) {
    const url = new URL("/parent/login", request.url);
    url.searchParams.set("error", "Missing email verification code.");
    return NextResponse.redirect(url);
  }
  const { error } = await createClient().auth.exchangeCodeForSession(code);
  if (error) {
    const url = new URL("/parent/login", request.url);
    url.searchParams.set("error", "The verification link is invalid or expired. Please request a new one.");
    return NextResponse.redirect(url);
  }
  return NextResponse.redirect(new URL(next, request.url));
}
