"use client";

import { createClient } from "@/utils/supabase/client";

export default function ParentLogout() {
  return <button onClick={async () => { await createClient().auth.signOut(); window.location.href = "/parent/login"; }} className="rounded-md border border-gray-lighter px-3 py-2 text-xs text-gray-darker">Sign out</button>;
}
