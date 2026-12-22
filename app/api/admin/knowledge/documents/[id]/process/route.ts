import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { processKnowledgeDocument } from "@/lib/knowledge-base";
export const maxDuration = 300;
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const denied = await requireAdmin(req); if (denied) return denied;
  try { return NextResponse.json({ ok: true, ...(await processKnowledgeDocument(params.id)) }); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Processing failed" }, { status: 500 }); }
}
