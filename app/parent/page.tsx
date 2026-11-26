import Link from "next/link";
import { redirect } from "next/navigation";
import ParentLogout from "@/components/parent/ParentLogout";
import CreateStudentProfile from "@/components/parent/CreateStudentProfile";
import { listStudentsWithEnrollment } from "@/lib/crm/db";
import { getStructuredStudentSchedule, getStudentClassDates } from "@/lib/crm/student-schedule";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export default async function ParentPortalPage() {
  const { data: { user } } = await createClient().auth.getUser();
  if (!user?.email) redirect("/parent/login");
  const email = user.email.trim().toLowerCase();
  const records = (await listStudentsWithEnrollment()).filter(({ student }) => student.parentEmail?.trim().toLowerCase() === email);

  return <main className="min-h-screen bg-white-warm px-5 py-10">
    <div className="mx-auto max-w-4xl">
      <header className="flex items-center justify-between gap-4"><div><Link href="/" className="text-xs uppercase tracking-widest text-gray-darker">Luna Art Studio</Link><h1 className="mt-2 font-display text-4xl text-gray-darkest">Parent portal</h1><p className="text-sm text-gray-darker">{user.email}</p></div><ParentLogout /></header>
      <div className="mt-8"><CreateStudentProfile /></div>
      {records.length === 0 ? <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-6"><h2 className="font-display text-2xl">No student profile linked yet</h2><p className="mt-2 text-sm text-gray-darker">Create a student profile above. The studio will review it and add class details.</p></div> : null}
      <div className="mt-8 grid gap-5">{records.map(({ student, summary }) => {
        const schedule = getStructuredStudentSchedule(student);
        const dates = getStudentClassDates(student);
        return <section key={student.id} className="rounded-2xl border border-gray-lighter bg-white p-6 card-shadow">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-3xl text-gray-darkest">{student.name}</h2><p className="mt-1 text-sm text-gray-darker">{schedule.map((item) => `${item.day} ${item.time}`).join(" · ") || "Schedule pending studio review"}</p>{student.status === "inactive" ? <span className="mt-2 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800">Pending review</span> : null}</div><div className="rounded-lg bg-accent-warm/10 px-4 py-2 text-center"><div className="text-xs text-gray-darker">Remaining lessons</div><div className="font-display text-2xl">{summary.remainingLessons}</div></div></div>
          <div className="mt-6"><h3 className="text-xs font-medium uppercase tracking-widest text-gray-darker">Upcoming class dates</h3>{dates.length ? <div className="mt-3 flex flex-wrap gap-2">{dates.map((date) => <span key={date} className="rounded-full border border-gray-lighter bg-white-warm px-3 py-1.5 text-sm">{date}</span>)}</div> : <p className="mt-2 text-sm text-gray-dark">No class dates posted yet.</p>}</div>
        </section>;
      })}</div>
    </div>
  </main>;
}
