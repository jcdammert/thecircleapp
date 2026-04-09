"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  online?: boolean;
};

export type Reaction = { emoji: string; userId: string };

export type Post = {
  id: string;
  circleId: string;
  authorId: string;
  content: string;
  postType: "text" | "idea" | "nudge";
  targetUserId?: string;
  reactions: Reaction[];
  createdAt: number;
};

export type Task = {
  id: string;
  circleId: string;
  createdBy: string;
  assignedTo: string;
  text: string;
  done: boolean;
  dueDate?: string;
  createdAt: number;
};

export type Event = {
  id: string;
  circleId: string;
  createdBy: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  allDay: boolean;
  color: string;
  createdAt: number;
};

export type Circle = {
  id: string;
  name: string;
  inviteCode: string;
  createdBy: string;
  memberIds: string[];
  createdAt: number;
};

type State = {
  currentUserId: string;
  users: User[];
  circles: Circle[];
  activeCircleId: string;
  posts: Post[];
  tasks: Task[];
  events: Event[];
};

const COLORS = ["#E8572A", "#34d399", "#60a5fa", "#a78bfa", "#f472b6", "#fbbf24", "#22d3ee"];

const id = () => Math.random().toString(36).slice(2, 10);
const code = () => Math.random().toString(36).slice(2, 8).toUpperCase();

const seed = (): State => {
  const me: User = { id: "u_me", name: "You", email: "you@circle.app", avatarColor: COLORS[0], online: true };
  const alex: User = { id: "u_alex", name: "Alex", email: "alex@circle.app", avatarColor: COLORS[2], online: true };
  const sam: User = { id: "u_sam", name: "Sam", email: "sam@circle.app", avatarColor: COLORS[3], online: false };
  const jordan: User = { id: "u_jordan", name: "Jordan", email: "jordan@circle.app", avatarColor: COLORS[4], online: true };

  const circle: Circle = {
    id: "c_familia",
    name: "La Familia",
    inviteCode: "FAMILIA",
    createdBy: me.id,
    memberIds: [me.id, alex.id, sam.id, jordan.id],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
  };

  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  return {
    currentUserId: me.id,
    users: [me, alex, sam, jordan],
    circles: [circle],
    activeCircleId: circle.id,
    posts: [
      {
        id: id(),
        circleId: circle.id,
        authorId: alex.id,
        content: "Pizza tonight? 🍕",
        postType: "idea",
        reactions: [{ emoji: "🔥", userId: me.id }, { emoji: "🍕", userId: jordan.id }],
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: id(),
        circleId: circle.id,
        authorId: jordan.id,
        content: "Don't forget trash night!",
        postType: "nudge",
        targetUserId: sam.id,
        reactions: [],
        createdAt: now - 1000 * 60 * 60 * 2,
      },
      {
        id: id(),
        circleId: circle.id,
        authorId: me.id,
        content: "Welcome to The Circle 👋",
        postType: "text",
        reactions: [{ emoji: "❤️", userId: alex.id }],
        createdAt: now - 1000 * 60 * 60 * 24,
      },
    ],
    tasks: [
      { id: id(), circleId: circle.id, createdBy: alex.id, assignedTo: me.id, text: "Buy groceries", done: false, dueDate: today, createdAt: now },
      { id: id(), circleId: circle.id, createdBy: me.id, assignedTo: sam.id, text: "Take out trash", done: false, dueDate: tomorrow, createdAt: now },
      { id: id(), circleId: circle.id, createdBy: jordan.id, assignedTo: jordan.id, text: "Book vet appointment", done: true, createdAt: now - 86400000 },
    ],
    events: [
      { id: id(), circleId: circle.id, createdBy: me.id, title: "Family dinner", date: today, time: "19:00", allDay: false, color: COLORS[0], createdAt: now },
      { id: id(), circleId: circle.id, createdBy: alex.id, title: "Movie night", date: tomorrow, time: "20:30", allDay: false, color: COLORS[2], createdAt: now },
    ],
  };
};

const KEY = "circle_state_v1";

const Ctx = createContext<{
  state: State;
  setState: React.Dispatch<React.SetStateAction<State>>;
  currentUser: User;
  activeCircle: Circle;
  members: User[];
  addPost: (content: string, type?: Post["postType"], targetUserId?: string) => void;
  toggleReaction: (postId: string, emoji: string) => void;
  addTask: (text: string, assignedTo: string, dueDate?: string) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  addEvent: (e: Omit<Event, "id" | "circleId" | "createdBy" | "createdAt" | "color">) => void;
  deleteEvent: (id: string) => void;
  createCircle: (name: string) => string;
  switchCircle: (id: string) => void;
  joinCircle: (code: string) => boolean;
  leaveCircle: () => void;
  removeMember: (userId: string) => void;
  nudge: (userId: string) => void;
} | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(seed);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    }
  }, [state, hydrated]);

  const currentUser = state.users.find(u => u.id === state.currentUserId)!;
  const activeCircle = state.circles.find(c => c.id === state.activeCircleId) ?? state.circles[0];
  const members = state.users.filter(u => activeCircle?.memberIds.includes(u.id));

  const addPost = useCallback((content: string, type: Post["postType"] = "text", targetUserId?: string) => {
    setState(s => ({
      ...s,
      posts: [
        { id: id(), circleId: s.activeCircleId, authorId: s.currentUserId, content, postType: type, targetUserId, reactions: [], createdAt: Date.now() },
        ...s.posts,
      ],
    }));
  }, []);

  const toggleReaction = useCallback((postId: string, emoji: string) => {
    setState(s => ({
      ...s,
      posts: s.posts.map(p => {
        if (p.id !== postId) return p;
        const has = p.reactions.find(r => r.userId === s.currentUserId && r.emoji === emoji);
        return {
          ...p,
          reactions: has
            ? p.reactions.filter(r => !(r.userId === s.currentUserId && r.emoji === emoji))
            : [...p.reactions, { emoji, userId: s.currentUserId }],
        };
      }),
    }));
  }, []);

  const addTask = useCallback((text: string, assignedTo: string, dueDate?: string) => {
    setState(s => ({
      ...s,
      tasks: [
        ...s.tasks,
        { id: id(), circleId: s.activeCircleId, createdBy: s.currentUserId, assignedTo, text, done: false, dueDate, createdAt: Date.now() },
      ],
    }));
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState(s => ({ ...s, tasks: s.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t) }));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setState(s => ({ ...s, tasks: s.tasks.filter(t => t.id !== taskId) }));
  }, []);

  const addEvent = useCallback((e: Omit<Event, "id" | "circleId" | "createdBy" | "createdAt" | "color">) => {
    setState(s => {
      const user = s.users.find(u => u.id === s.currentUserId)!;
      return {
        ...s,
        events: [
          ...s.events,
          { ...e, id: id(), circleId: s.activeCircleId, createdBy: s.currentUserId, color: user.avatarColor, createdAt: Date.now() },
        ],
      };
    });
  }, []);

  const deleteEvent = useCallback((eid: string) => {
    setState(s => ({ ...s, events: s.events.filter(e => e.id !== eid) }));
  }, []);

  const createCircle = useCallback((name: string) => {
    const newId = "c_" + id();
    setState(s => ({
      ...s,
      circles: [
        ...s.circles,
        { id: newId, name, inviteCode: code(), createdBy: s.currentUserId, memberIds: [s.currentUserId], createdAt: Date.now() },
      ],
      activeCircleId: newId,
    }));
    return newId;
  }, []);

  const switchCircle = useCallback((cid: string) => setState(s => ({ ...s, activeCircleId: cid })), []);

  const joinCircle = useCallback((inviteCode: string) => {
    let joined = false;
    setState(s => {
      const c = s.circles.find(x => x.inviteCode.toUpperCase() === inviteCode.toUpperCase());
      if (!c) return s;
      joined = true;
      if (c.memberIds.includes(s.currentUserId)) return { ...s, activeCircleId: c.id };
      return {
        ...s,
        activeCircleId: c.id,
        circles: s.circles.map(x => x.id === c.id ? { ...x, memberIds: [...x.memberIds, s.currentUserId] } : x),
      };
    });
    return joined;
  }, []);

  const leaveCircle = useCallback(() => {
    setState(s => {
      if (s.circles.length <= 1) return s;
      const remaining = s.circles.filter(c => c.id !== s.activeCircleId);
      return {
        ...s,
        circles: s.circles.map(c => c.id === s.activeCircleId ? { ...c, memberIds: c.memberIds.filter(id => id !== s.currentUserId) } : c),
        activeCircleId: remaining[0].id,
      };
    });
  }, []);

  const removeMember = useCallback((userId: string) => {
    setState(s => ({
      ...s,
      circles: s.circles.map(c => c.id === s.activeCircleId ? { ...c, memberIds: c.memberIds.filter(id => id !== userId) } : c),
    }));
  }, []);

  const nudge = useCallback((userId: string) => {
    const u = state.users.find(x => x.id === userId);
    if (!u) return;
    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
      new Notification(`👋 You nudged ${u.name}`, { body: "They'll feel that.", icon: "/icon-192.png" });
    }
  }, [state.users]);

  return (
    <Ctx.Provider value={{
      state, setState, currentUser, activeCircle, members,
      addPost, toggleReaction, addTask, toggleTask, deleteTask,
      addEvent, deleteEvent, createCircle, switchCircle, joinCircle,
      leaveCircle, removeMember, nudge,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}
