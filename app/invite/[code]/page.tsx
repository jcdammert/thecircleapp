"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { StoreProvider, useStore } from "@/lib/store";

function Joiner({ code }: { code: string }) {
  const router = useRouter();
  const { joinCircle, activeCircle } = useStore();
  const [status, setStatus] = useState<"pending" | "ok" | "fail">("pending");

  useEffect(() => {
    const ok = joinCircle(code);
    setStatus(ok ? "ok" : "fail");
    if (ok) setTimeout(() => router.push("/dashboard/feed"), 1200);
  }, [code, joinCircle, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-black text-white text-xl mb-5">○</div>
      {status === "pending" && <p className="text-muted">Joining…</p>}
      {status === "ok" && (
        <>
          <h1 className="text-2xl font-black mb-1">You&apos;re in!</h1>
          <p className="text-muted">Welcome to {activeCircle?.name}</p>
        </>
      )}
      {status === "fail" && (
        <>
          <h1 className="text-2xl font-black mb-1">Invalid invite</h1>
          <p className="text-muted text-sm mb-5">This code doesn&apos;t match any circle.</p>
          <Link href="/dashboard" className="bg-accent text-white font-bold px-5 py-2.5 rounded-full">Go to dashboard</Link>
        </>
      )}
    </div>
  );
}

export default function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  return (
    <StoreProvider>
      <Joiner code={code} />
    </StoreProvider>
  );
}
