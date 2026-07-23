"use client";

/**
 * Sidebar — Desktop collapsible sidebar.
 *
 * Framer Motion animates the width between 240px (expanded) and 64px (collapsed).
 * The sidebar itself doesn't manage state — it receives `collapsed` as a prop
 * and `onToggle` as an action. State lives in the Zustand ui.store.
 *
 * This separation makes it easy to unit-test and reuse in mobile contexts.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SidebarNav } from "./sidebar-nav";
import { APP_CONFIG } from "@/config/app";
import { cn } from "@/lib/utils";

const SIDEBAR_EXPANDED_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  orgName?: string;
  plan?: string;
}

export function Sidebar({ collapsed, onToggle, orgName, plan = "Free" }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_EXPANDED_WIDTH }}
      transition={{ type: "spring", stiffness: 300, damping: 35, mass: 0.8 }}
      className={cn(
        "bg-sidebar border-sidebar-border relative hidden h-full flex-col border-r lg:flex",
      )}
      aria-label="Sidebar navigation"
    >
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-sidebar-border px-3",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        {/* Logo / Brand */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 overflow-hidden"
          aria-label={`${APP_CONFIG.name} — Go to dashboard`}
        >
          <div className="bg-primary flex size-7 shrink-0 items-center justify-center rounded-md">
            <span className="text-sm font-bold text-white">S</span>
          </div>
          <motion.span
            animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
            transition={{ duration: 0.2 }}
            className="text-sidebar-foreground overflow-hidden whitespace-nowrap text-sm font-semibold"
          >
            {APP_CONFIG.name}
          </motion.span>
        </Link>

        {/* Collapse toggle — only visible when expanded */}
        <motion.div
          animate={{ opacity: collapsed ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className={collapsed ? "pointer-events-none absolute" : "shrink-0"}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            className="text-sidebar-foreground/60 hover:text-sidebar-foreground size-7"
          >
            <PanelLeftClose className="size-4" />
          </Button>
        </motion.div>
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <SidebarNav collapsed={collapsed} />
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <div className="border-sidebar-border border-t">
        {/* Expand button — visible only when collapsed */}
        {collapsed ? (
          <div className="flex h-12 items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              aria-label="Expand sidebar"
              className="text-sidebar-foreground/60 hover:text-sidebar-foreground size-7"
            >
              <PanelLeftOpen className="size-4" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 px-3 py-3">
            {/* Org info */}
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-sidebar-foreground truncate text-xs font-medium">
                {orgName ?? "My Organization"}
              </span>
              <span className="text-sidebar-foreground/50 text-[10px]">
                {plan} plan
              </span>
            </div>
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary hover:bg-primary/10 shrink-0 text-[10px]"
            >
              {plan}
            </Badge>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
