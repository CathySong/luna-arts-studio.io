import type { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/crm/api-auth";
import { createPayment, getStudent, updateStudent } from "@/lib/crm/db";
import { normalizeClassDay, normalizeClassTimeSlot, setStudentClassDates } from "@/lib/crm/student-schedule";

type Context = { params: { id: string } };

function strings(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item).trim()).filter(Boolean);
}

export async function POST(req: NextRequest, { params }: Context) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const student = await getStudent(params.id);
  if (!student) return NextResponse.json({ error: "Student not found." }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const classDays = strings(body.classDays).map(normalizeClassDay);
  const classTimeSlots = strings(body.classTimeSlots).map(normalizeClassTimeSlot);
  const classDates = strings(body.classDates);
  if (!classDays.length || classDays.length !== classTimeSlots.length) {
    return NextResponse.json({ error: "Each class day needs one matching time slot." }, { status: 400 });
  }
  if (!classDates.length || classDates.some((date) => !/^\d{4}-\d{2}-\d{2}$/.test(date))) {
    return NextResponse.json({ error: "Add at least one valid class date." }, { status: 400 });
  }
  const defaultPrice = Number(body.defaultPrice);
  if (!Number.isFinite(defaultPrice) || defaultPrice < 0) return NextResponse.json({ error: "Enter a valid lesson price." }, { status: 400 });

  const paymentAmount = body.paymentAmount === "" || body.paymentAmount == null ? undefined : Number(body.paymentAmount);
  const lessonsPurchased = body.lessonsPurchased === "" || body.lessonsPurchased == null ? undefined : Number(body.lessonsPurchased);
  const paidAt = typeof body.paidAt === "string" ? body.paidAt : "";
  const hasPayment = paymentAmount !== undefined || lessonsPurchased !== undefined || Boolean(paidAt);
  if (hasPayment && (!Number.isFinite(paymentAmount) || paymentAmount! < 0 || !Number.isInteger(lessonsPurchased) || lessonsPurchased! < 1 || !/^\d{4}-\d{2}-\d{2}$/.test(paidAt))) {
    return NextResponse.json({ error: "Payment needs amount, lesson count, and paid date." }, { status: 400 });
  }

  const cleanedNotes = (student.notes ?? "")
    .replace("家长通过 Parent Portal 创建；待管理员审核课程信息。", "")
    .trim();
  const updated = await updateStudent(student.id, {
    status: "active",
    classDays,
    classTimeSlots,
    defaultPrice,
    notes: setStudentClassDates(cleanedNotes || undefined, classDates),
  });

  if (hasPayment) {
    await createPayment(student.id, {
      amount: paymentAmount!, lessonsPurchased: lessonsPurchased!, paidAt,
      notes: "Recorded during enrollment approval",
    });
  }

  revalidatePath("/admin", "layout");
  revalidatePath("/parent");
  return NextResponse.json({ student: updated });
}
