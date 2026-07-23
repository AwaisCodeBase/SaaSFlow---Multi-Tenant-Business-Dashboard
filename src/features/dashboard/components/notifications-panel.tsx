/**
 * NotificationsPanel — Inline notification list for the dashboard.
 *
 * Server Component. This is different from the topbar NotificationButton
 * (which is a floating dropdown). This component renders inside the page
 * as a card — useful for an at-a-glance view without needing to open a dropdown.
 */

import { cn } from "@/lib/utils";
import type { NotificationItem } from "../data/mock";

const TYPE_STYLES: Record<
  NotificationItem["type"],
  { dot: string; bg: string }
> = {
  success: { dot: "bg-green-500", bg: "bg-green-500/8" },
  warning: { dot: "bg-amber-500", bg: "bg-amber-500/8" },
  info: { dot: "bg-blue-500", bg: "bg-blue-500/8" },
  error: { dot: "bg-red-500", bg: "bg-red-500/8" },
};

interface NotificationsPanelProps {
  notifications: NotificationItem[];
}

export function NotificationsPanel({ notifications }: NotificationsPanelProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold leading-none">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none">
              {unreadCount}
            </span>
          )}
        </div>
        <button className="text-primary text-xs font-medium hover:underline">
          Mark all read
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {notifications.map((notif) => {
          const styles = TYPE_STYLES[notif.type];
          return (
            <div
              key={notif.id}
              className={cn(
                "flex items-start gap-3 rounded-lg p-2.5 transition-colors",
                !notif.read && styles.bg,
                notif.read && "hover:bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "mt-1 size-2 shrink-0 rounded-full",
                  styles.dot,
                  notif.read && "opacity-40",
                )}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm leading-snug",
                    notif.read ? "text-muted-foreground" : "text-foreground font-medium",
                  )}
                >
                  {notif.title}
                </p>
                <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed line-clamp-2">
                  {notif.body}
                </p>
              </div>
              <time className="text-muted-foreground shrink-0 text-[10px]">
                {notif.timestamp}
              </time>
            </div>
          );
        })}
      </div>
    </div>
  );
}
