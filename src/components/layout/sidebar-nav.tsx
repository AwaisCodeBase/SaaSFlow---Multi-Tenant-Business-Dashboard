"use client";

/**
 * SidebarNav — Navigation items with active state detection.
 *
 * Active state is computed from the current pathname:
 * - /dashboard matches only if pathname === "/dashboard"
 * - /customers matches if pathname.startsWith("/customers")
 * This prevents false positives (e.g. "/" matching everything).
 *
 * When the sidebar is collapsed, labels are hidden and Tooltips
 * show the label on hover for accessibility.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Receipt,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { NAV_SECTIONS } from "@/config/app";

// Map string icon names to actual Lucide components.
// This lets us store icon names in config (serializable) while using real components here.
const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Receipt,
  Settings,
};

interface SidebarNavProps {
  collapsed: boolean;
}

export function SidebarNav({ collapsed }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-1 px-2 py-2" aria-label="Main navigation">
      {NAV_SECTIONS.map((section, sectionIndex) => (
        <div key={section.label}>
          {/* Section separator (not before the first section) */}
          {sectionIndex > 0 && (
            <div className="my-2 px-1">
              <Separator />
            </div>
          )}

          {/* Section label — hidden when collapsed */}
          <AnimatePresence>
            {!collapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="text-muted-foreground mb-1 px-2 text-[10px] font-semibold tracking-widest uppercase"
              >
                {section.label}
              </motion.p>
            )}
          </AnimatePresence>

          {section.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            const navItem = (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-9 items-center gap-3 rounded-md px-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  collapsed && "justify-center px-0",
                )}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="bg-primary absolute left-0 h-5 w-0.5 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                {/* Icon */}
                {Icon && (
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                    )}
                    aria-hidden="true"
                  />
                )}

                {/* Label — animates out when collapsed */}
                <AnimatePresence initial={false}>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );

            // Wrap with Tooltip when collapsed so users still know what each icon is
            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger render={navItem} />
                  <TooltipContent side="right" sideOffset={8}>
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return navItem;
          })}
        </div>
      ))}
    </nav>
  );
}
