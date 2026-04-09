import { User } from "@/lib/store";

export function Avatar({ user, size = 36, showStatus = false }: { user: User; size?: number; showStatus?: boolean }) {
  const initials = user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="relative inline-flex shrink-0">
      <div
        className="rounded-full flex items-center justify-center font-bold text-white"
        style={{ width: size, height: size, background: user.avatarColor, fontSize: size * 0.4 }}
      >
        {initials}
      </div>
      {showStatus && user.online && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success border-2 border-background" />
      )}
    </div>
  );
}
