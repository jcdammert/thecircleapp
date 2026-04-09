"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { Avatar } from "@/components/Avatar";
import { BellIcon, CopyIcon, TrashIcon } from "@/components/Icons";

export default function CirclePage() {
  const { activeCircle, members, currentUser, nudge, leaveCircle, removeMember } = useStore();
  const [copied, setCopied] = useState(false);

  if (!activeCircle) return null;

  const isAdmin = activeCircle.createdBy === currentUser.id;
  const inviteUrl = typeof window !== "undefined"
    ? `${window.location.origin}/invite/${activeCircle.inviteCode}`
    : `/invite/${activeCircle.inviteCode}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(inviteUrl); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  return (
    <>
      <Header title="Circle" />
      <div className="p-4 md:p-6">
        <div className="bg-surface border border-border rounded-2xl p-4 mb-5">
          <div className="text-[10px] uppercase tracking-wider text-muted font-bold mb-1">Invite link</div>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs bg-surface-2 px-3 py-2.5 rounded-xl truncate font-mono">{inviteUrl}</code>
            <button onClick={copy} className="px-3 py-2.5 rounded-xl bg-accent text-white text-xs font-bold hover:bg-accent-hover flex items-center gap-1.5">
              <CopyIcon size={14} /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="text-[11px] text-muted mt-2">Code: <span className="font-mono font-bold text-foreground">{activeCircle.inviteCode}</span></div>
        </div>

        <div className="text-[11px] uppercase tracking-wider text-muted font-bold mb-2 px-1">Members ({members.length})</div>
        <ul className="flex flex-col gap-2">
          {members.map(m => (
            <li key={m.id} className="bg-surface border border-border rounded-2xl p-3 flex items-center gap-3">
              <Avatar user={m} size={44} showStatus />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm flex items-center gap-2">
                  {m.name}
                  {m.id === currentUser.id && <span className="text-[10px] text-muted">(you)</span>}
                  {m.id === activeCircle.createdBy && <span className="text-[10px] text-accent font-bold">ADMIN</span>}
                </div>
                <div className="text-[11px] text-muted">{m.email}</div>
              </div>
              {m.id !== currentUser.id && (
                <button onClick={() => nudge(m.id)} title={`Nudge ${m.name}`} className="w-9 h-9 rounded-full bg-accent/15 text-accent hover:bg-accent hover:text-white flex items-center justify-center">
                  <BellIcon size={16} />
                </button>
              )}
              {isAdmin && m.id !== currentUser.id && (
                <button onClick={() => { if (confirm(`Remove ${m.name}?`)) removeMember(m.id); }} className="w-9 h-9 rounded-full hover:bg-surface-2 text-muted hover:text-danger flex items-center justify-center">
                  <TrashIcon size={16} />
                </button>
              )}
            </li>
          ))}
        </ul>

        <button
          onClick={() => { if (confirm("Leave this circle?")) leaveCircle(); }}
          className="mt-6 w-full text-sm font-bold text-danger border border-danger/30 rounded-2xl py-3 hover:bg-danger/10"
        >
          Leave circle
        </button>
      </div>
    </>
  );
}
