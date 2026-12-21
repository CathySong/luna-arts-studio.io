import { NextResponse } from "next/server";
import { listWebsiteClasses } from "@/lib/crm/website-classes";
import { listCoursePricing } from "@/lib/crm/course-pricing";

export const dynamic = "force-dynamic";

export async function GET() {
  const [classes, pricing] = await Promise.all([listWebsiteClasses(), listCoursePricing()]);
  return NextResponse.json({ classes, pricing }, { headers: { "Cache-Control": "no-store" } });
}
