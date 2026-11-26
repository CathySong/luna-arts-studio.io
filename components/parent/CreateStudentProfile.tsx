"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateStudentProfile() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/parent/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"), age: form.get("age"),
        parentName: form.get("parentName"), parentPhone: form.get("parentPhone"),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setError(data.error || "Unable to create profile."); setBusy(false); return; }
    setOpen(false); setBusy(false); router.refresh();
  }

  if (!open) return <button onClick={() => setOpen(true)} className="rounded-md bg-accent-warm px-4 py-2 text-sm font-medium text-gray-darkest">+ Add student profile</button>;
  return <form onSubmit={submit} className="mt-6 rounded-2xl border border-accent-warm/40 bg-white p-6 card-shadow">
    <div className="flex items-start justify-between gap-4"><div><h2 className="font-display text-2xl">Create student profile</h2><p className="mt-1 text-sm text-gray-darker">The studio will review the profile before enabling classes or messages.</p></div><button type="button" onClick={() => setOpen(false)} className="text-sm text-gray-darker">Cancel</button></div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm text-gray-darker">Student name *<input name="name" required maxLength={100} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" /></label>
      <label className="text-sm text-gray-darker">Age<input name="age" type="number" min={0} max={25} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" /></label>
      <label className="text-sm text-gray-darker">Parent name<input name="parentName" maxLength={100} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" /></label>
      <label className="text-sm text-gray-darker">Parent phone<input name="parentPhone" type="tel" maxLength={30} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" /></label>
    </div>
    {error ? <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}
    <button disabled={busy} className="mt-5 rounded-md bg-gray-darkest px-5 py-2.5 text-sm text-white disabled:opacity-50">{busy ? "Creating…" : "Create profile"}</button>
  </form>;
}
