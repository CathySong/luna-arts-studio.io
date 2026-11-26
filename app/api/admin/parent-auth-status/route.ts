import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/crm/api-auth";
import { getSupabaseAdmin } from "@/lib/crm/supabase-client";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  const email = req.nextUrl.searchParams.get("email")?.trim().toLowerCase();
  if (!email) return NextResponse.json({ error: "email is required" }, { status: 400 });

  let page = 1;
  while (page <= 20) {
    const { data, error } = await getSupabaseAdmin().auth.admin.listUsers({ page, perPage: 1000 });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const user = data.users.find((candidate) => candidate.email?.toLowerCase() === email);
    if (user) {
      return NextResponse.json({
        found: true,
        email: user.email,
        emailConfirmed: Boolean(user.email_confirmed_at),
        createdAt: user.created_at,
        confirmationSentAt: user.confirmation_sent_at ?? null,
        lastSignInAt: user.last_sign_in_at ?? null,
      });
    }
    if (data.users.length < 1000) break;
    page += 1;
  }
  return NextResponse.json({ found: false, email });
}
