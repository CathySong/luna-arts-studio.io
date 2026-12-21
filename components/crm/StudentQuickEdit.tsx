"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import type { Student, StudentStatus } from "@/lib/crm/types";

function join(values: string[]) {
  return values.join(", ");
}

function split(value: string) {
  return value.split(/[,，\n]/).map((item) => item.trim()).filter(Boolean);
}

export default function StudentQuickEdit({ student }: { student: Student }) {
  const router = useRouter();
  const [status, setStatus] = useState<StudentStatus>(student.status);
  const [days, setDays] = useState(join(student.classDays));
  const [times, setTimes] = useState(join(student.classTimeSlots));
  const [price, setPrice] = useState(student.defaultPrice == null ? "" : String(student.defaultPrice));
  const [state, setState] = useState("");

  async function save() {
    const classDays = split(days);
    const classTimeSlots = split(times);
    if (classDays.length !== classTimeSlots.length) {
      setState("日期与时间数量需一致");
      return;
    }
    setState("Saving…");
    const response = await fetch(`/api/admin/students/${student.id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        classDays,
        classTimeSlots,
        defaultPrice: price.trim() === "" ? null : Number(price),
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      setState(typeof result.error === "string" ? result.error : "Save failed");
      return;
    }
    setState("Saved");
    router.refresh();
  }

  return (
    <div className="grid min-w-[690px] grid-cols-[110px_150px_190px_100px_80px] items-center gap-2">
      <select value={status} onChange={(e) => setStatus(e.target.value as StudentStatus)} className="rounded border border-gray-lighter px-2 py-1.5 text-xs">
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <input value={days} onChange={(e) => setDays(e.target.value)} placeholder="周三, 周五" className="rounded border border-gray-lighter px-2 py-1.5 text-xs" />
      <input value={times} onChange={(e) => setTimes(e.target.value)} placeholder="16:00–17:30, 17:00–18:30" className="rounded border border-gray-lighter px-2 py-1.5 text-xs" />
      <div className="flex items-center rounded border border-gray-lighter px-2"><span className="text-xs text-gray-dark">$</span><input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-1 py-1.5 text-xs outline-none" /></div>
      <button type="button" onClick={() => void save()} disabled={state === "Saving…"} className="rounded bg-accent-warm px-3 py-1.5 text-xs font-semibold disabled:opacity-50">Save</button>
      {state ? <div className={`col-span-5 text-[11px] ${state === "Saved" ? "text-emerald-700" : "text-gray-darker"}`}>{state}</div> : null}
    </div>
  );
}
