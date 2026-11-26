"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Student = { id: string; name: string; age?: number; parentName?: string; parentEmail?: string; parentPhone?: string; createdAt: string };
const split = (value: FormDataEntryValue | null) => String(value ?? "").split(/[,，|\n]/).map((item) => item.trim()).filter(Boolean);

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
        classDays: split(form.get("classDays")), classTimeSlots: split(form.get("classTimeSlots")),
        classDates: split(form.get("classDates")), defaultPrice: form.get("defaultPrice"),
        paymentAmount: form.get("paymentAmount"), lessonsPurchased: form.get("lessonsPurchased"), paidAt: form.get("paidAt"),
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
        <label className="text-sm">Class days *<input name="classDays" required placeholder="周三, 周六" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label>
        <label className="text-sm">Matching time slots *<input name="classTimeSlots" required placeholder="16:00–17:30, 14:30–16:00" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label>
        <label className="text-sm md:col-span-2">Specific class dates *<textarea name="classDates" required rows={3} placeholder="2026-12-03, 2026-12-10, 2026-12-17" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label>
        <label className="text-sm">Price per lesson *<input name="defaultPrice" required type="number" min="0" step="0.01" placeholder="60" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label>
      </div>
      <div className="mt-6 rounded-lg bg-white-warm p-4"><h3 className="font-medium">Initial payment (optional)</h3><div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="text-sm">Amount<input name="paymentAmount" type="number" min="0" step="0.01" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label><label className="text-sm">Lessons purchased<input name="lessonsPurchased" type="number" min="1" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label><label className="text-sm">Paid date<input name="paidAt" type="date" className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2" /></label></div></div>
      {error ? <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}
      <button disabled={busy} className="mt-5 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50">{busy ? "Approving…" : "Approve enrollment"}</button>
      <p className="mt-2 text-xs text-gray-dark">Approval activates the student and immediately updates the parent portal. SMS remains separately controlled in SMS Agent.</p>
    </form> : null}
  </section>;
}
