"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FeedIcon, TaskIcon, CalIcon, CircleIcon } from "./Icons";

const tabs = [
  { href: "/dashboard/feed", label: "Feed", icon: FeedIcon },
  { href: "/dashboard/tasks", label: "Tasks", icon: TaskIcon },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalIcon },
  { href: "/dashboard/circle", label: "Circle", icon: CircleIcon },
];

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur border-t border-border">
      <div className="max-w-[480px] mx-auto grid grid-cols-4">
        {tabs.map(t => {
          const active = pathname?.startsWith(t.href);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${active ? "text-accent" : "text-muted hover:text-foreground"}`}
            >
              <Icon size={22} />
              <span>{t.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 border-r border-border bg-surface/40 h-screen sticky top-0 p-4">
      <Link href="/dashboard/feed" className="flex items-center gap-2 px-2 py-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-black text-white">○</div>
        <span className="font-bold text-lg tracking-tight">The Circle</span>
      </Link>
      <nav className="flex flex-col gap-1">
        {tabs.map(t => {
          const active = pathname?.startsWith(t.href);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${active ? "bg-accent text-white" : "text-muted hover:text-foreground hover:bg-surface"}`}
            >
              <Icon size={20} />
              {t.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto text-xs text-muted px-2">v0.1 · The Circle</div>
    </aside>
  );
}
