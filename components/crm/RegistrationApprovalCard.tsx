"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { fallEnrollmentConfig } from "@/config/fall-enrollment";

type Student = { id: string; name: string; age?: number; parentName?: string; parentEmail?: string; parentPhone?: string; createdAt: string };
const sessions = fallEnrollmentConfig.sessions.filter((session) => "anchorWeekDates" in session && session.classCount === 10);
const classOptions = fallEnrollmentConfig.weeklySchedule.flatMap((day) =>
  day.slots.map((slot) => ({ value: `${day.day}|${slot.time}`, label: `${day.day} · ${slot.time} · ${slot.title}` }))
);

export default function RegistrationApprovalCard({ student }: { student: Student }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function approve(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/admin/registrations/${student.id}/approve`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: form.get("sessionId"), classSlot: form.get("classSlot"), defaultPrice: form.get("defaultPrice"),
        paymentAmount: form.get("paymentAmount"), lessonsPurchased: 10, paidAt: form.get("paidAt"),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setError(data.error || "Approval failed."); setBusy(false); return; }
    router.refresh();
  }

  return <section className="rounded-xl border border-gray-lighter bg-white p-5 card-shadow">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="font-display text-2xl">{student.name}</h2><p className="mt-1 text-sm text-gray-darker">Age {student.age ?? "—"} · Parent: {student.parentName || "—"}</p><p className="text-sm text-gray-darker">{student.parentEmail} · {student.parentPhone || "No phone"}</p><p className="mt-2 text-xs text-gray-dark">Submitted {new Date(student.createdAt).toLocaleString()}</p></div><button onClick={() => setOpen(!open)} className="rounded-md bg-accent-warm px-4 py-2 text-sm font-medium">{open ? "Close" : "Review & approve"}</button></div>
    {open ? <form onSubmit={approve} className="mt-6 border-t border-gray-lighter pt-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">Session *<select name="sessionId" required className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2"><option value="">Select session</option>{sessions.map((session) => <option key={session.id} value={session.id}>{session.label} · 10 lessons</option>)}</select></label>
        <label className="text-sm">Class *<select name="classSlot" required className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2"><option value="">Select class</option>{classOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
        <div className="text-sm md:col-span-2 rounded-md bg-blue-50 p-3 text-blue-900">Class dates are generated automatically from the selected Session. Every enrollment includes 10 lessons, and studio closure weeks are skipped for every student.</div>
        <label className="text-sm">Price per lesson *<input name="defaultPrice" required type="number" min="0" step="0.01" placeholder="60" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label>
      </div>
      <div className="mt-6 rounded-lg bg-white-warm p-4"><h3 className="font-medium">Initial payment (optional)</h3><div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="text-sm">Amount<input name="paymentAmount" type="number" min="0" step="0.01" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label><label className="text-sm">Lessons<input value="10" readOnly className="mt-1 w-full rounded-md border border-gray-lighter bg-gray-50 px-3 py-2" /></label><label className="text-sm">Paid date<input name="paidAt" type="date" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label></div></div>
      {error ? <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}
      <button disabled={busy} className="mt-5 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50">{busy ? "Approving…" : "Approve enrollment"}</button>
      <p className="mt-2 text-xs text-gray-dark">Approval activates the student and immediately updates the parent portal. SMS remains separately controlled in SMS Agent.</p>
    </form> : null}
  </section>;
}
