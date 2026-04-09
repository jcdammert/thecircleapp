type P = { className?: string; size?: number };
const s = (p: P) => ({ width: p.size ?? 22, height: p.size ?? 22, className: p.className, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const FeedIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>);
export const TaskIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>);
export const CalIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>);
export const CircleIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>);
export const PlusIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M12 5v14M5 12h14"/></svg>);
export const SendIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>);
export const BellIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>);
export const CheckIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M20 6L9 17l-5-5"/></svg>);
export const TrashIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>);
export const CopyIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>);
export const SparkIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>);
export const ChevronIcon = (p: P) => (<svg viewBox="0 0 24 24" {...s(p)}><path d="M6 9l6 6 6-6"/></svg>);
