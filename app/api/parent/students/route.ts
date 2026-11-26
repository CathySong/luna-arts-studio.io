import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { createStudent, listStudents } from "@/lib/crm/db";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: NextRequest) {
  const { data: { user } } = await createClient().auth.getUser();
  if (!user?.email) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });

  const email = user.email.trim().toLowerCase();
  const existing = (await listStudents()).filter((student) => student.parentEmail?.trim().toLowerCase() === email);
  if (existing.length >= 10) return NextResponse.json({ error: "Please contact the studio to add another student." }, { status: 400 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const parentName = typeof body.parentName === "string" ? body.parentName.trim() : "";
  const parentPhone = typeof body.parentPhone === "string" ? body.parentPhone.trim() : "";
  const age = body.age === "" || body.age == null ? undefined : Number(body.age);
  if (!name || name.length > 100) return NextResponse.json({ error: "Student name is required." }, { status: 400 });
  if (age !== undefined && (!Number.isInteger(age) || age < 0 || age > 25)) return NextResponse.json({ error: "Enter a valid age." }, { status: 400 });

  const student = await createStudent({
    name,
    age,
    parentName: parentName || undefined,
    parentEmail: email,
    parentPhone: parentPhone || undefined,
    classDays: [],
    classTimeSlots: [],
    status: "inactive",
    hobbies: [],
    lovedArts: [],
    notes: "家长通过 Parent Portal 创建；待管理员审核课程信息。",
    classesTaken: 0,
    source: "other",
    sourceCustom: "Parent Portal registration",
  });
  return NextResponse.json({ student }, { status: 201 });
}
