import Link from "next/link";
import { notFound } from "next/navigation";

import StudentRecordPanel from "@/components/crm/StudentRecordPanel";
import StudentForm from "@/components/crm/StudentForm";
import SyncKnowledgeButton from "@/components/crm/SyncKnowledgeButton";
import RenewalLinkButton from "@/components/crm/RenewalLinkButton";
import { getStudent, getStudentRecord } from "@/lib/crm/db";
import { getNotebookLmMode, isNotebookLmConfigured } from "@/lib/crm/notebooklm";
import { getStructuredStudentSchedule, getStudentClassDates } from "@/lib/crm/student-schedule";

type Props = {
  params: { id: string };
  searchParams?: { classDate?: string };
};

function todayInNewYork() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export default async function AdminStudentDetailPage({ params, searchParams }: Props) {
  const student = await getStudent(params.id);
  if (!student) notFound();
  const record = await getStudentRecord(params.id);
  if (!record) notFound();

  const { summary } = record;
  const schedule = getStructuredStudentSchedule(student);
  const classDates = getStudentClassDates(student);
  const today = todayInNewYork();
  const attendanceByDate = new Map(record.attendances.map((attendance) => [attendance.date, attendance]));
  const selectedClassDate = /^\d{4}-\d{2}-\d{2}$/.test(searchParams?.classDate ?? "")
    ? searchParams?.classDate
    : undefined;

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin/students"
          className="text-xs uppercase tracking-ultra text-gray-dark hover:text-accent-warm"
        >
          ← 学生列表
        </Link>
        <div className="font-display text-3xl text-gray-darkest tracking-wide">{student.name}</div>
        <p className="text-sm text-gray-darker">
          {student.parentName ? `${student.parentName} · ` : ""}
          {student.parentEmail ?? student.parentPhone ?? ""}
          <span className="block mt-2 text-xs">
            剩余课时 <strong className={summary.remainingLessons <= 2 ? "text-amber-700" : ""}>{summary.remainingLessons}</strong>
            {" · "}
            上课 {summary.usedLessons} 次 · 点评 {record.reviews.length} 篇
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs">
          {student.defaultPrice ? (
            <span className="rounded-md bg-accent-warm/15 border border-accent-warm/40 px-2 py-1 text-gray-darkest">
              💰 ${student.defaultPrice}/课
            </span>
          ) : null}
          {student.source ? (
            <span className="rounded-md bg-gray-lightest border border-gray-lighter px-2 py-1 text-gray-darker">
              📣 来源: {student.source}
              {student.sourceCustom ? ` (${student.sourceCustom})` : ""}
            </span>
          ) : null}
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2">
          <RenewalLinkButton studentId={student.id} disabled={!student.parentEmail} />
          {!student.parentEmail ? <span className="text-xs text-gray-dark">请先填写家长邮箱</span> : null}
        </div>
      </div>

      <section className="rounded-xl border border-gray-lighter bg-white p-6 card-shadow">
        <div className="font-display text-2xl text-gray-darkest">上课安排</div>
        <div className="mt-4 grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-gray-darker">上课时间</div>
            {schedule.length ? (
              <div className="mt-2 space-y-1 text-sm text-gray-darkest">
                {schedule.map((item, index) => (
                  <div key={`${item.day}-${item.time}-${index}`}>{item.day} {item.time}</div>
                ))}
              </div>
            ) : <p className="mt-2 text-sm text-gray-dark">尚未安排</p>}
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-gray-darker">Session 上课日期</div>
            {classDates.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {classDates.map((date) => {
                  const attendance = attendanceByDate.get(date);
                  const completedPendingDetails = date < today && !attendance;
                  const href = attendance
                    ? `#attendance-${attendance.id}`
                    : `?classDate=${date}#add-attendance`;
                  return (
                    <Link
                      key={date}
                      href={href}
                      className={`rounded-lg border px-3 py-2 text-sm transition hover:-translate-y-0.5 ${
                        attendance
                          ? "border-gray-400 bg-gray-200 text-gray-700"
                          : completedPendingDetails
                            ? "border-gray-300 border-dashed bg-gray-50 text-gray-600"
                            : "border-accent-warm/50 bg-white-warm text-gray-darkest"
                      }`}
                    >
                      <span className="block">{date}</span>
                      <span className="block text-[10px] font-medium uppercase tracking-wide">
                        {attendance ? "✓ 已完成 · 有记录" : completedPendingDetails ? "✓ 已完成 · 待补记录" : "待上课"}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : <p className="mt-2 text-sm text-gray-dark">尚未同步具体日期；自动短信不会发送。</p>}
          </div>
        </div>
        <p className="mt-5 text-xs text-gray-dark">
          实心灰色表示已有课堂记录；虚线灰色表示课程已完成、但后台资料待补充；未来课程显示为待上课。点击日期可查看或补充当天记录与点评。
        </p>
      </section>

      <section className="rounded-xl border border-gray-lighter bg-white p-6 md:p-8 card-shadow">
        <div className="font-display text-2xl text-gray-darkest mb-2">学生档案</div>
        <p className="text-sm text-gray-darker mb-8">
          上课记录、课堂点评与付款 — 该学生的完整学习历程
        </p>
        <StudentRecordPanel studentId={student.id} initialDate={selectedClassDate} />
      </section>

      {isNotebookLmConfigured() ? (
        <section className="rounded-xl border border-gray-lighter bg-white p-6 card-shadow space-y-4 max-w-xl">
          <div className="font-display text-lg text-gray-darkest">NotebookLM 同步</div>
          <p className="text-sm text-gray-darker">
            将档案同步到 NotebookLM（{getNotebookLmMode() === "google" ? "Google Cloud" : "REST proxy"}）
          </p>
          <SyncKnowledgeButton studentId={student.id} />
        </section>
      ) : null}

      <section className="space-y-4 border-t border-gray-lighter pt-8">
        <div className="font-display text-xl text-gray-darkest">编辑基本信息</div>
        <StudentForm student={student} />
      </section>
    </div>
  );
}
