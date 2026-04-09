"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { PostCard } from "@/components/PostCard";
import { SendIcon, SparkIcon } from "@/components/Icons";

export default function FeedPage() {
  const { state, activeCircle, addPost } = useStore();
  const [text, setText] = useState("");
  const [type, setType] = useState<"text" | "idea">("text");

  const posts = useMemo(
    () => state.posts.filter(p => p.circleId === activeCircle?.id).sort((a, b) => b.createdAt - a.createdAt),
    [state.posts, activeCircle?.id],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addPost(text.trim(), type);
    setText("");
    setType("text");
  };

  return (
    <>
      <Header title="Feed" />
      <div className="p-4 md:p-6">
        <form onSubmit={submit} className="bg-surface border border-border rounded-2xl p-3 mb-4">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="What's on your mind?"
            rows={2}
            className="w-full bg-transparent outline-none resize-none text-sm placeholder:text-muted"
          />
          <div className="flex items-center justify-between mt-2">
            <button
              type="button"
              onClick={() => setType(t => t === "idea" ? "text" : "idea")}
              className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full transition-colors ${type === "idea" ? "bg-accent text-white" : "bg-surface-2 text-muted hover:text-foreground"}`}
            >
              <SparkIcon size={12} /> idea
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-full bg-accent text-white hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <SendIcon size={14} /> Post
            </button>
          </div>
        </form>

        {posts.length === 0 ? (
          <div className="text-center py-16 text-muted">
            <div className="text-4xl mb-2">💬</div>
            <p className="font-bold">Nothing here yet</p>
            <p className="text-xs">Be the first to post in {activeCircle?.name}.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {posts.map(p => <PostCard key={p.id} post={p} />)}
          </div>
        )}
      </div>
    </>
  );
}
