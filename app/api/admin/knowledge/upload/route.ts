import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { getSupabaseAdmin } from "@/lib/crm/supabase-client";
import { ACCEPTED_KNOWLEDGE_TYPES, KNOWLEDGE_BUCKET, safeFileName, sha256 } from "@/lib/knowledge-base";

export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  try {
    const form = await req.formData();
    const file = form.get("file"); const collectionId = String(form.get("collectionId") || "");
    if (!(file instanceof File) || !collectionId) return NextResponse.json({ error: "File and collection are required" }, { status: 400 });
    if (file.size > 50 * 1024 * 1024) return NextResponse.json({ error: "Maximum file size is 50 MB" }, { status: 400 });
    const mime = file.type || "application/octet-stream";
    if (!ACCEPTED_KNOWLEDGE_TYPES.includes(mime) && !/\.(pdf|docx|txt|md|epub|jpg|jpeg|png|webp)$/i.test(file.name)) return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    const buffer = Buffer.from(await file.arrayBuffer()); const hash = sha256(buffer);
    const sb = getSupabaseAdmin();
    const { data: existing } = await sb.from("knowledge_documents").select("*").eq("collection_id", collectionId).eq("sha256", hash).maybeSingle();
    if (existing) return NextResponse.json({ document: existing, duplicate: true });
    const id = crypto.randomUUID(); const storagePath = `${collectionId}/${id}/${safeFileName(file.name)}`;
    const { error: uploadError } = await sb.storage.from(KNOWLEDGE_BUCKET).upload(storagePath, buffer, { contentType: mime, upsert: false });
    if (uploadError) throw new Error(uploadError.message);
    const { data, error } = await sb.from("knowledge_documents").insert({ id, collection_id: collectionId, title: String(form.get("title") || file.name.replace(/\.[^.]+$/, "")), original_filename: file.name, storage_path: storagePath, mime_type: mime, byte_size: file.size, sha256: hash, author: String(form.get("author") || "").trim() || null }).select("*").single();
    if (error) { await sb.storage.from(KNOWLEDGE_BUCKET).remove([storagePath]); throw new Error(error.message); }
    return NextResponse.json({ document: data }, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Upload failed" }, { status: 400 }); }
}
