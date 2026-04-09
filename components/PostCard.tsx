"use client";

import { useState } from "react";
import { Post, useStore } from "@/lib/store";
import { Avatar } from "./Avatar";
import { SparkIcon } from "./Icons";

const EMOJIS = ["❤️", "🔥", "😂", "🎉", "👍", "🙏"];

const timeAgo = (ts: number) => {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return `${Math.floor(h / 24)}d`;
};

export function PostCard({ post }: { post: Post }) {
  const { state, toggleReaction, currentUser } = useStore();
  const author = state.users.find(u => u.id === post.authorId);
  const target = post.targetUserId ? state.users.find(u => u.id === post.targetUserId) : null;
  const [pickerOpen, setPickerOpen] = useState(false);

  if (!author) return null;

  const grouped = post.reactions.reduce<Record<string, string[]>>((acc, r) => {
    (acc[r.emoji] ||= []).push(r.userId);
    return acc;
  }, {});

  return (
    <article className="bg-surface border border-border rounded-2xl p-4 slide-up">
      <header className="flex items-center gap-3 mb-2">
        <Avatar user={author} size={36} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">{author.name}</span>
            {post.postType === "idea" && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                <SparkIcon size={10} /> idea
              </span>
            )}
            {post.postType === "nudge" && target && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent text-white">
                nudged {target.name}
              </span>
            )}
          </div>
          <div className="text-xs text-muted">{timeAgo(post.createdAt)}</div>
        </div>
      </header>
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        {Object.entries(grouped).map(([emoji, uids]) => {
          const mine = uids.includes(currentUser.id);
          return (
            <button
              key={emoji}
              onClick={() => toggleReaction(post.id, emoji)}
              className={`pop inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-colors ${mine ? "bg-accent/15 border-accent text-accent" : "bg-surface-2 border-border hover:border-accent/40"}`}
            >
              <span>{emoji}</span><span className="font-semibold">{uids.length}</span>
            </button>
          );
        })}
        <div className="relative">
          <button onClick={() => setPickerOpen(o => !o)} className="px-2.5 py-1 rounded-full text-xs bg-surface-2 border border-border hover:border-accent/40 text-muted">
            +
          </button>
          {pickerOpen && (
            <div className="absolute bottom-full mb-2 left-0 bg-surface-2 border border-border rounded-full px-2 py-1.5 flex gap-1 shadow-2xl pop z-10">
              {EMOJIS.map(e => (
                <button key={e} onClick={() => { toggleReaction(post.id, e); setPickerOpen(false); }} className="text-lg hover:scale-125 transition-transform">{e}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
