import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { getSupabaseAdmin } from "@/lib/crm/supabase-client";
import { KNOWLEDGE_BUCKET } from "@/lib/knowledge-base";
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const sb = getSupabaseAdmin(); const { data } = await sb.from("knowledge_documents").select("storage_path").eq("id", params.id).maybeSingle();
  if (!data) return NextResponse.json({ error: "Document not found" }, { status: 404 });
  const { error } = await sb.from("knowledge_documents").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  await sb.storage.from(KNOWLEDGE_BUCKET).remove([data.storage_path]); return NextResponse.json({ ok: true });
}
