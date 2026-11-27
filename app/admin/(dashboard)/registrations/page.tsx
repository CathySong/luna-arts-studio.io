import RegistrationApprovalCard from "@/components/crm/RegistrationApprovalCard";
import { listStudents } from "@/lib/crm/db";

export const dynamic = "force-dynamic";

export default async function RegistrationsPage() {
  const pending = (await listStudents())
    .filter((student) => student.status === "inactive" && student.sourceCustom === "Parent Portal registration")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return <div className="space-y-6"><div><h1 className="font-display text-3xl">Enrollment approvals</h1><p className="mt-2 text-sm text-gray-darker">Select one Session and class. The system assigns the shared 10-week calendar automatically, including school-wide closure weeks.</p></div>{pending.map((student) => <RegistrationApprovalCard key={student.id} student={student} />)}{!pending.length ? <div className="rounded-xl border border-gray-lighter bg-white p-8 text-center text-gray-darker">No pending registrations.</div> : null}</div>;
}
