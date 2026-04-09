"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { Avatar } from "@/components/Avatar";
import { CheckIcon, PlusIcon, TrashIcon, BellIcon } from "@/components/Icons";

type Filter = "all" | "mine" | "done";

export default function TasksPage() {
  const { state, activeCircle, members, currentUser, addTask, toggleTask, deleteTask, nudge } = useStore();
  const [filter, setFilter] = useState<Filter>("all");
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");
  const [assignee, setAssignee] = useState(currentUser.id);
  const [due, setDue] = useState("");

  const tasks = useMemo(() => {
    const list = state.tasks.filter(t => t.circleId === activeCircle?.id);
    const filtered = filter === "mine" ? list.filter(t => t.assignedTo === currentUser.id)
      : filter === "done" ? list.filter(t => t.done)
      : list;
    return filtered.sort((a, b) => Number(a.done) - Number(b.done) || a.createdAt - b.createdAt);
  }, [state.tasks, activeCircle?.id, filter, currentUser.id]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text.trim(), assignee, due || undefined);
    setText(""); setDue(""); setAdding(false);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <Header title="Tasks" />
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1 bg-surface border border-border rounded-full p-1">
            {(["all", "mine", "done"] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-colors ${filter === f ? "bg-accent text-white" : "text-muted hover:text-foreground"}`}
              >{f}</button>
            ))}
          </div>
          <button onClick={() => setAdding(a => !a)} className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover">
            <PlusIcon size={20} />
          </button>
        </div>

        {adding && (
          <form onSubmit={submit} className="bg-surface border border-border rounded-2xl p-3 mb-4 slide-up flex flex-col gap-2">
            <input autoFocus value={text} onChange={e => setText(e.target.value)} placeholder="What needs doing?" className="bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent" />
            <div className="flex gap-2">
              <select value={assignee} onChange={e => setAssignee(e.target.value)} className="flex-1 bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent">
                {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
              <input type="date" value={due} onChange={e => setDue(e.target.value)} className="flex-1 bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent" />
            </div>
            <button type="submit" className="bg-accent text-white font-bold text-sm py-2.5 rounded-xl hover:bg-accent-hover">Add task</button>
          </form>
        )}

        {tasks.length === 0 ? (
          <div className="text-center py-16 text-muted">
            <div className="text-4xl mb-2">✅</div>
            <p className="font-bold">No tasks yet</p>
            <p className="text-xs">Assign something to someone!</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {tasks.map(t => {
              const assignedUser = state.users.find(u => u.id === t.assignedTo);
              const overdue = !t.done && t.dueDate && t.dueDate < today;
              return (
                <li key={t.id} className={`group bg-surface border rounded-2xl p-3 flex items-center gap-3 ${overdue ? "border-danger/40 pulse-soft" : "border-border"}`}>
                  <button
                    onClick={() => toggleTask(t.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${t.done ? "bg-success border-success text-background" : "border-border hover:border-accent"}`}
                  >
                    {t.done && <CheckIcon size={14} />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium ${t.done ? "line-through text-muted" : ""}`}>{t.text}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      {assignedUser && <span className="text-[11px] text-muted">→ {assignedUser.name}</span>}
                      {t.dueDate && <span className={`text-[11px] ${overdue ? "text-danger font-bold" : "text-muted"}`}>· {t.dueDate}</span>}
                    </div>
                  </div>
                  {assignedUser && <Avatar user={assignedUser} size={28} />}
                  {overdue && assignedUser && (
                    <button onClick={() => nudge(assignedUser.id)} title={`Nudge ${assignedUser.name}`} className="w-8 h-8 rounded-full bg-accent/15 text-accent hover:bg-accent hover:text-white flex items-center justify-center">
                      <BellIcon size={14} />
                    </button>
                  )}
                  <button onClick={() => deleteTask(t.id)} className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-full hover:bg-surface-2 text-muted hover:text-danger flex items-center justify-center transition-opacity">
                    <TrashIcon size={14} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
