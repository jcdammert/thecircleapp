"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stub: real auth (NextAuth/Supabase) hooks in here later
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <Link href="/" className="flex items-center gap-2 mb-10">
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-black text-white">○</div>
        <span className="font-bold text-xl tracking-tight">The Circle</span>
      </Link>

      <div className="w-full max-w-sm bg-surface border border-border rounded-3xl p-6">
        <h1 className="text-2xl font-black mb-1">Welcome in</h1>
        <p className="text-muted text-sm mb-6">Sign in to your circles</p>

        <button className="w-full flex items-center justify-center gap-2 bg-foreground text-background font-bold py-3 rounded-full mb-3 hover:opacity-90">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1H12v3.2h5.35c-.25 1.4-1.7 4.1-5.35 4.1-3.2 0-5.85-2.65-5.85-5.9s2.65-5.9 5.85-5.9c1.85 0 3.05.8 3.75 1.5l2.55-2.5C16.85 4.05 14.65 3 12 3 6.95 3 2.85 7.05 2.85 12.1S6.95 21.2 12 21.2c6.95 0 9.5-4.85 9.5-7.4 0-.5-.05-.9-.15-1.3z"/></svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 my-4 text-xs text-muted"><div className="flex-1 h-px bg-border" />or<div className="flex-1 h-px bg-border" /></div>

        <form onSubmit={submit} className="flex flex-col gap-2">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="bg-surface-2 rounded-xl px-4 py-3 text-sm outline-none border border-border focus:border-accent"
          />
          <button type="submit" className="bg-accent text-white font-bold py-3 rounded-xl hover:bg-accent-hover">
            Send magic link
          </button>
        </form>

        <p className="text-[11px] text-muted text-center mt-5">
          Demo mode — any details work. Real auth wires in later.
        </p>
      </div>
    </div>
  );
}
