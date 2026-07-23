/**
 * QuickActions — Grid of shortcut buttons for common tasks.
 *
 * Server Component — static links, no interaction state.
 * Each action is an anchor tag so it works without JavaScript.
 *
 * In production these could be dynamic (e.g. show only actions the user has
 * permission to perform based on their role from the session).
 */

import Link from "next/link";
import {
  FilePlus,
  UserPlus,
  BarChart2,
  Download,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickAction {
  label: string;
  description: string;
  href: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}

const ACTIONS: QuickAction[] = [
  {
    label: "New Invoice",
    description: "Create a billing invoice",
    href: "/billing",
    icon: FilePlus,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    label: "Add Customer",
    description: "Register a new customer",
    href: "/customers",
    icon: UserPlus,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "View Analytics",
    description: "Charts and trends",
    href: "/analytics",
    icon: BarChart2,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-600 dark:text-green-400",
  },
  {
    label: "Export Data",
    description: "Download reports",
    href: "/billing",
    icon: Download,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    label: "Manage Team",
    description: "Invite team members",
    href: "/settings/team",
    icon: Users,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    label: "Settings",
    description: "Account preferences",
    href: "/settings",
    icon: Settings,
    iconBg: "bg-slate-500/10",
    iconColor: "text-slate-600 dark:text-slate-400",
  },
];

export function QuickActions() {
  return (
    <div className="bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-5">
      <div>
        <h3 className="text-sm font-semibold leading-none">Quick Actions</h3>
        <p className="text-muted-foreground mt-1 text-xs">
          Common tasks, one click away
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {ACTIONS.map((action) => (
          <Link
            key={action.href + action.label}
            href={action.href}
            className={cn(
              "flex items-center gap-2.5 rounded-lg border p-2.5 text-left",
              "transition-colors hover:bg-muted/50",
              "focus-visible:outline-2 focus-visible:outline-offset-1",
            )}
          >
            <div
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-md",
                action.iconBg,
              )}
            >
              <action.icon
                className={cn("size-3.5", action.iconColor)}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{action.label}</p>
              <p className="text-muted-foreground truncate text-[10px]">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
