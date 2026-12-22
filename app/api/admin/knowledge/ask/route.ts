import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { answerFromKnowledge } from "@/lib/knowledge-base";
export const maxDuration = 60;
export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  try { const body = await req.json(); const question = String(body.question || "").trim(); if (!question) return NextResponse.json({ error: "Question is required" }, { status: 400 }); return NextResponse.json(await answerFromKnowledge(question, body.collectionId || null)); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Question failed" }, { status: 500 }); }
}
