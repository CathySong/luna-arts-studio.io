import { fallEnrollmentConfig } from "@/config/fall-enrollment";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase-client";

export type CoursePricing = {
  id: string;
  courseKey: string;
  title: string;
  price?: number;
  priceUnit: string;
  publicNote?: string;
  active: boolean;
  sortOrder: number;
};

export function courseKey(title: string) {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function fallbackPricing(): CoursePricing[] {
  const privatePrice = Number(fallEnrollmentConfig.privateLesson.note.match(/\$([\d.]+)/)?.[1] ?? 85);
  return [{ id: "fallback-private-lesson", courseKey: "private-lesson", title: "Private Lesson", price: privatePrice, priceUnit: "per hour", publicNote: "Please contact us to schedule", active: true, sortOrder: 100 }];
}

function fromRow(row: Record<string, unknown>): CoursePricing {
  const isPrivate = String(row.course_key) === "private-lesson";
  return { id: String(row.id), courseKey: String(row.course_key), title: String(row.title), price: row.price == null ? (isPrivate ? undefined : 40) : Number(row.price), priceUnit: row.price == null && !isPrivate ? "per class" : String(row.price_unit || "per lesson"), publicNote: row.public_note ? String(row.public_note) : undefined, active: row.active !== false, sortOrder: Number(row.sort_order ?? 0) };
}

export async function listCoursePricing(includeInactive = false): Promise<CoursePricing[]> {
  if (!isSupabaseConfigured()) return fallbackPricing();
  const { data, error } = await getSupabaseAdmin().from("website_course_pricing").select("*").order("sort_order");
  if (error) return fallbackPricing();
  const rows = (data ?? []).map(fromRow);
  return includeInactive ? rows : rows.filter((row) => row.active);
}

export async function saveCoursePricing(item: Omit<CoursePricing, "id"> & { id?: string }) {
  const row = { course_key: item.courseKey || courseKey(item.title), title: item.title, price: item.price ?? null, price_unit: item.priceUnit, public_note: item.publicNote || null, active: item.active, sort_order: item.sortOrder, updated_at: new Date().toISOString() };
  const query = item.id && !item.id.startsWith("fallback-")
    ? getSupabaseAdmin().from("website_course_pricing").update(row).eq("id", item.id)
    : getSupabaseAdmin().from("website_course_pricing").upsert(row, { onConflict: "course_key" });
  const { data, error } = await query.select("*").single();
  if (error) throw new Error(error.message);
  return fromRow(data);
}

export function formatCoursePrice(item?: CoursePricing) {
  if (!item || item.price == null) return item?.publicNote || "Contact us for pricing";
  return `$${Number.isInteger(item.price) ? item.price : item.price.toFixed(2)} ${item.priceUnit}${item.publicNote ? ` · ${item.publicNote}` : ""}`;
}
