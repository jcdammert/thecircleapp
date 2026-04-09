import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 md:px-10 py-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-black text-white">○</div>
          <span className="font-bold text-lg tracking-tight">The Circle</span>
        </div>
        <Link href="/login" className="text-sm font-bold px-4 py-2 rounded-full border border-border hover:bg-surface">Sign in</Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-2xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold mb-4">A shared life dashboard</div>
        <h1 className="text-4xl md:text-6xl font-black leading-[1.05] tracking-tight mb-5">
          Group chat meets<br />to-do list meets<br />shared calendar.
        </h1>
        <p className="text-muted text-base md:text-lg max-w-md mb-8">
          For families, roommates, and friend groups who want one place for everything.
          Drop ideas, assign tasks, plan together. No more "did you see my text?"
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
          <Link href="/login" className="flex-1 bg-accent text-white font-bold py-3.5 rounded-full hover:bg-accent-hover">Get started</Link>
          <Link href="/dashboard" className="flex-1 border border-border font-bold py-3.5 rounded-full hover:bg-surface">Try the demo</Link>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl text-left">
          {[
            { e: "💬", t: "Feed", d: "Post ideas, react, vibe" },
            { e: "✅", t: "Tasks", d: "Assign & nudge" },
            { e: "📅", t: "Calendar", d: "Plan together" },
            { e: "👯", t: "Circles", d: "One link to join" },
          ].map(f => (
            <div key={f.t} className="bg-surface border border-border rounded-2xl p-4">
              <div className="text-2xl mb-1">{f.e}</div>
              <div className="font-bold text-sm">{f.t}</div>
              <div className="text-xs text-muted">{f.d}</div>
            </div>
          ))}
        </div>
      </main>

      <footer className="text-center py-6 text-xs text-muted">© The Circle</footer>
    </div>
  );
}
