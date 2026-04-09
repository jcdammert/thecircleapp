"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Avatar } from "./Avatar";
import { ChevronIcon, PlusIcon, BellIcon } from "./Icons";

export function Header({ title }: { title: string }) {
  const { state, currentUser, activeCircle, switchCircle, createCircle, joinCircle } = useStore();
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [joining, setJoining] = useState(false);
  const [newName, setNewName] = useState("");
  const [joinCode, setJoinCode] = useState("");

  const requestNotif = async () => {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-4 md:px-6 h-14">
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="flex items-center gap-2 text-left"
          >
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted leading-none">{title}</div>
              <div className="flex items-center gap-1 font-bold text-base">
                {activeCircle?.name ?? "No circle"}
                <ChevronIcon size={16} className="text-muted" />
              </div>
            </div>
          </button>
          {open && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-surface border border-border rounded-2xl shadow-2xl p-2 slide-up">
              <div className="text-[10px] uppercase tracking-wider text-muted px-3 py-2">Your circles</div>
              {state.circles.map(c => (
                <button
                  key={c.id}
                  onClick={() => { switchCircle(c.id); setOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-surface-2 ${c.id === activeCircle?.id ? "bg-surface-2" : ""}`}
                >
                  <span className="font-medium text-sm">{c.name}</span>
                  <span className="text-[10px] text-muted">{c.memberIds.length} members</span>
                </button>
              ))}
              <div className="border-t border-border my-2" />
              {!creating && !joining && (
                <div className="flex gap-2 px-1">
                  <button onClick={() => setCreating(true)} className="flex-1 text-xs font-medium py-2 rounded-xl bg-accent text-white hover:bg-accent-hover">+ New circle</button>
                  <button onClick={() => setJoining(true)} className="flex-1 text-xs font-medium py-2 rounded-xl border border-border hover:bg-surface-2">Join</button>
                </div>
              )}
              {creating && (
                <form onSubmit={e => { e.preventDefault(); if (newName.trim()) { createCircle(newName.trim()); setNewName(""); setCreating(false); setOpen(false); } }} className="px-1 flex gap-2">
                  <input autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="Circle name" className="flex-1 bg-surface-2 rounded-xl px-3 py-2 text-sm outline-none border border-border focus:border-accent" />
                  <button className="text-xs font-bold px-3 rounded-xl bg-accent text-white">Create</button>
                </form>
              )}
              {joining && (
                <form onSubmit={e => { e.preventDefault(); if (joinCircle(joinCode.trim())) { setJoinCode(""); setJoining(false); setOpen(false); } else { alert("Invalid code"); } }} className="px-1 flex gap-2">
                  <input autoFocus value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())} placeholder="INVITE CODE" className="flex-1 bg-surface-2 rounded-xl px-3 py-2 text-sm outline-none border border-border focus:border-accent uppercase" />
                  <button className="text-xs font-bold px-3 rounded-xl bg-accent text-white">Join</button>
                </form>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={requestNotif} className="w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-muted hover:text-foreground">
            <BellIcon size={20} />
          </button>
          <Avatar user={currentUser} size={32} showStatus />
        </div>
      </div>
    </header>
  );
}
