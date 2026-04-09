"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { PlusIcon, TrashIcon } from "@/components/Icons";

const DAY_MS = 86400000;
const dayLabel = (d: Date) => d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

export default function CalendarPage() {
  const { state, activeCircle, addEvent, deleteEvent } = useStore();
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("");

  const events = useMemo(
    () => state.events.filter(e => e.circleId === activeCircle?.id).sort((a, b) => (a.date + (a.time ?? "")).localeCompare(b.date + (b.time ?? ""))),
    [state.events, activeCircle?.id],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, typeof events>();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 14; i++) {
      const d = new Date(today.getTime() + i * DAY_MS);
      map.set(d.toISOString().slice(0, 10), []);
    }
    for (const e of events) {
      if (map.has(e.date)) map.get(e.date)!.push(e);
    }
    return Array.from(map.entries());
  }, [events]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addEvent({ title: title.trim(), date, time: time || undefined, allDay: !time });
    setTitle(""); setTime(""); setAdding(false);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <Header title="Calendar" />
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">Next 2 weeks</h2>
          <button onClick={() => setAdding(a => !a)} className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover">
            <PlusIcon size={20} />
          </button>
        </div>

        {adding && (
          <form onSubmit={submit} className="bg-surface border border-border rounded-2xl p-3 mb-4 slide-up flex flex-col gap-2">
            <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="Event title" className="bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent" />
            <div className="flex gap-2">
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="flex-1 bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent" />
              <input type="time" value={time} onChange={e => setTime(e.target.value)} className="flex-1 bg-surface-2 rounded-xl px-3 py-2.5 text-sm outline-none border border-border focus:border-accent" />
            </div>
            <button type="submit" className="bg-accent text-white font-bold text-sm py-2.5 rounded-xl hover:bg-accent-hover">Add event</button>
          </form>
        )}

        <div className="flex flex-col gap-3">
          {grouped.map(([dateStr, list]) => {
            const d = new Date(dateStr + "T00:00");
            const isToday = dateStr === today;
            return (
              <div key={dateStr}>
                <div className={`text-[11px] uppercase tracking-wider font-bold mb-1.5 ${isToday ? "text-accent" : "text-muted"}`}>
                  {isToday ? "Today · " : ""}{dayLabel(d)}
                </div>
                {list.length === 0 ? (
                  <div className="text-xs text-muted/60 italic px-3 py-2">— nothing scheduled</div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {list.map(ev => {
                      const creator = state.users.find(u => u.id === ev.createdBy);
                      return (
                        <div key={ev.id} className="group bg-surface border border-border rounded-2xl p-3 flex items-center gap-3 relative overflow-hidden">
                          <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: ev.color }} />
                          <div className="flex-1 min-w-0 pl-2">
                            <div className="font-bold text-sm">{ev.title}</div>
                            <div className="text-[11px] text-muted">
                              {ev.allDay ? "All day" : ev.time}
                              {creator && ` · added by ${creator.name}`}
                            </div>
                          </div>
                          <button onClick={() => deleteEvent(ev.id)} className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-full hover:bg-surface-2 text-muted hover:text-danger flex items-center justify-center transition-opacity">
                            <TrashIcon size={14} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
