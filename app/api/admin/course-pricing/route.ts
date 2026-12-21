import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/crm/api-auth";
import { courseKey, listCoursePricing, saveCoursePricing } from "@/lib/crm/course-pricing";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  return NextResponse.json({ pricing: await listCoursePricing(true) });
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    if (!title) throw new Error("Course title is required");
    const price = body.price === "" || body.price == null ? undefined : Number(body.price);
    if (price !== undefined && (!Number.isFinite(price) || price < 0)) throw new Error("Price must be a non-negative number");
    const item = await saveCoursePricing({ id: typeof body.id === "string" ? body.id : undefined, courseKey: String(body.courseKey || courseKey(title)), title, price, priceUnit: String(body.priceUnit || "per lesson").trim(), publicNote: String(body.publicNote || "").trim() || undefined, active: body.active !== false, sortOrder: Number(body.sortOrder) || 0 });
    return NextResponse.json({ pricing: item });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save pricing" }, { status: 400 }); }
}
