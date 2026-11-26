"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function ParentAuthForm({ mode }: { mode: "login" | "register" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const errorMessage = new URLSearchParams(window.location.search).get("error");
    if (errorMessage) setError(errorMessage);
  }, []);

  async function resendConfirmation() {
    if (!email) { setError("Enter your email first."); return; }
    setBusy(true); setError(""); setMessage("");
    const { error: authError } = await createClient().auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/parent` },
    });
    if (authError) setError(authError.message);
    else setMessage("A new verification email has been sent. Please use the newest link.");
    setBusy(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    const supabase = createClient();
    if (mode === "register") {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/parent` },
      });
      if (authError) setError(authError.message);
      else if (data.session) window.location.href = "/parent";
      else setMessage("Registration received. Please check your email and click the verification link, then sign in.");
    } else {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) setError(authError.message);
      else window.location.href = "/parent";
    }
    setBusy(false);
  }

  return (
    <div className="min-h-screen bg-white-warm px-6 py-16">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-xs uppercase tracking-widest text-gray-darker">← Luna Art Studio</Link>
        <div className="mt-8 rounded-2xl border border-gray-lighter bg-white p-8 card-shadow">
          <h1 className="font-display text-3xl text-gray-darkest">{mode === "register" ? "Parent registration" : "Parent portal"}</h1>
          <p className="mt-2 text-sm text-gray-darker">
            {mode === "register" ? "Use the same email listed in your child's studio profile." : "Sign in to view your child's classes and account."}
          </p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block text-sm text-gray-darker">Email
              <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" />
            </label>
            <label className="block text-sm text-gray-darker">Password
              <input type="password" required minLength={8} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-gray-lighter px-3 py-2 outline-none focus:border-accent-warm" />
            </label>
            {error ? <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}
            {message ? <div className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</div> : null}
            <button disabled={busy} className="w-full rounded-md bg-accent-warm px-4 py-2.5 text-sm font-medium disabled:opacity-50">{busy ? "Please wait…" : mode === "register" ? "Create account" : "Sign in"}</button>
            {mode === "register" ? <button type="button" disabled={busy} onClick={resendConfirmation} className="w-full rounded-md border border-gray-lighter px-4 py-2.5 text-sm text-gray-darker disabled:opacity-50">Resend verification email</button> : null}
          </form>
          <p className="mt-6 text-center text-sm text-gray-darker">
            {mode === "register" ? "Already registered? " : "Need an account? "}
            <Link className="text-accent-warm underline" href={mode === "register" ? "/parent/login" : "/parent/register"}>{mode === "register" ? "Sign in" : "Register"}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
