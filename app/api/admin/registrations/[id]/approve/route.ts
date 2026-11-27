import type { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/crm/api-auth";
import { createPayment, getStudent, updateStudent } from "@/lib/crm/db";
import { normalizeClassDay, normalizeClassTimeSlot, setStudentClassDates } from "@/lib/crm/student-schedule";
import { datesForSessionWeekday, getEnrollmentSession, setStudentEnrollmentSession } from "@/lib/crm/enrollment-sessions";

type Context = { params: { id: string } };

export async function POST(req: NextRequest, { params }: Context) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const student = await getStudent(params.id);
  if (!student) return NextResponse.json({ error: "Student not found." }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const session = getEnrollmentSession(String(body.sessionId ?? ""));
  const [rawDay, rawTime] = String(body.classSlot ?? "").split("|");
  const classDays = rawDay ? [normalizeClassDay(rawDay)] : [];
  const classTimeSlots = rawTime ? [normalizeClassTimeSlot(rawTime)] : [];
  if (!session || !classDays.length || !classTimeSlots.length) return NextResponse.json({ error: "Select a valid Session and class." }, { status: 400 });
  const classDates = datesForSessionWeekday(session, classDays[0]);
  if (classDates.length !== 10) return NextResponse.json({ error: "This Session does not have exactly 10 class weeks." }, { status: 400 });
  const defaultPrice = Number(body.defaultPrice);
  if (!Number.isFinite(defaultPrice) || defaultPrice < 0) return NextResponse.json({ error: "Enter a valid lesson price." }, { status: 400 });

  const paymentAmount = body.paymentAmount === "" || body.paymentAmount == null ? undefined : Number(body.paymentAmount);
  const lessonsPurchased = 10;
  const paidAt = typeof body.paidAt === "string" ? body.paidAt : "";
  const hasPayment = paymentAmount !== undefined || lessonsPurchased !== undefined || Boolean(paidAt);
  if (hasPayment && (!Number.isFinite(paymentAmount) || paymentAmount! < 0 || !Number.isInteger(lessonsPurchased) || lessonsPurchased! < 1 || !/^\d{4}-\d{2}-\d{2}$/.test(paidAt))) {
    return NextResponse.json({ error: "Payment needs amount, lesson count, and paid date." }, { status: 400 });
  }

  const cleanedNotes = setStudentEnrollmentSession((student.notes ?? "")
    .replace("家长通过 Parent Portal 创建；待管理员审核课程信息。", "")
    .trim(), session);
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
