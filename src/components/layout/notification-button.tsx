"use client";

/**
 * NotificationButton — Bell icon with unread badge and dropdown.
 *
 * In production, notifications would be fetched via TanStack Query
 * from an API endpoint and updated in real-time via WebSocket or SSE.
 * For now, this renders static mock data to demonstrate the UI pattern.
 */

import { useState } from "react";
import { Bell, CheckCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatRelativeDate } from "@/lib/utils";

interface Notification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: Date;
  type: "info" | "success" | "warning";
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "New user signed up",
    body: "Jane Smith created an account and is pending verification.",
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    type: "info",
  },
  {
    id: "2",
    title: "Payment received",
    body: "Acme Corp paid invoice #INV-0042 for $1,200.",
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: "success",
  },
  {
    id: "3",
    title: "Subscription expiring soon",
    body: "3 customers have subscriptions expiring in the next 7 days.",
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    type: "warning",
  },
];

const TYPE_STYLES: Record<Notification["type"], string> = {
  info: "bg-blue-500",
  success: "bg-green-500",
  warning: "bg-amber-500",
};

export function NotificationButton() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function dismiss(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label={
              unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "No new notifications"
            }
          />
        }
      >
        <Bell className="size-4" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="bg-primary absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full text-[10px] font-semibold text-white"
            aria-hidden="true"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="end" className="w-80">
        {/* Header */}
        <div className="flex items-center justify-between px-1.5 py-1.5">
          <DropdownMenuLabel className="text-foreground px-0 text-sm font-semibold">
            Notifications
          </DropdownMenuLabel>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs transition-colors"
              aria-label="Mark all notifications as read"
            >
              <CheckCheck className="size-3" />
              Mark all read
            </button>
          )}
        </div>

        <DropdownMenuSeparator />

        {/* Notification list */}
        {notifications.length === 0 ? (
          <div className="text-muted-foreground px-3 py-6 text-center text-sm">
            You&apos;re all caught up!
          </div>
        ) : (
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  "group relative flex gap-3 px-3 py-2.5 transition-colors hover:bg-muted/50",
                  !notification.read && "bg-primary/5",
                )}
              >
                {/* Type indicator dot */}
                <div
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    TYPE_STYLES[notification.type],
                    notification.read && "opacity-40",
                  )}
                  aria-hidden="true"
                />

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm leading-snug",
                      notification.read
                        ? "text-muted-foreground"
                        : "text-foreground font-medium",
                    )}
                  >
                    {notification.title}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                    {notification.body}
                  </p>
                  <p className="text-muted-foreground/60 mt-1 text-[10px]">
                    {formatRelativeDate(notification.createdAt)}
                  </p>
                </div>

                {/* Dismiss button */}
                <button
                  onClick={() => dismiss(notification.id)}
                  className="text-muted-foreground/0 group-hover:text-muted-foreground absolute top-2 right-2 transition-colors hover:text-foreground"
                  aria-label={`Dismiss notification: ${notification.title}`}
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {notifications.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <div className="px-1.5 py-1">
              <button className="text-primary hover:text-primary/80 w-full py-1 text-center text-xs transition-colors">
                View all notifications
              </button>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
