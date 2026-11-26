import AdminShell from "@/components/crm/AdminShell";
import { listStudents } from "@/lib/crm/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const pendingCount = (await listStudents()).filter((student) => student.status === "inactive" && student.sourceCustom === "Parent Portal registration").length;
  return <AdminShell pendingCount={pendingCount}>{children}</AdminShell>;
}
