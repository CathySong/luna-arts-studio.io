import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { getSupabaseAdmin } from "@/lib/crm/supabase-client";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const sb = getSupabaseAdmin();
  const [{ data: collections, error: cError }, { data: documents, error: dError }] = await Promise.all([
    sb.from("knowledge_collections").select("*").order("created_at"),
    sb.from("knowledge_documents").select("*, knowledge_jobs(id,status,progress,error_message,created_at)").order("created_at", { ascending: false }),
  ]);
  if (cError || dError) return NextResponse.json({ error: cError?.message || dError?.message }, { status: 500 });
  return NextResponse.json({ collections, documents });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Collection name is required" }, { status: 400 });
  const { data, error } = await getSupabaseAdmin().from("knowledge_collections").insert({ name, description: String(body.description || "").trim() || null, visibility: body.visibility === "published" ? "published" : "private" }).select("*").single();
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ collection: data }, { status: 201 });
}
