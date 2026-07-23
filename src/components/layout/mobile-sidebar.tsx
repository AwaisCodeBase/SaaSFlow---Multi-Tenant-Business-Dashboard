"use client";

/**
 * MobileSidebar — Slide-in drawer for mobile navigation.
 *
 * Uses the Sheet (Base UI Dialog) component for a11y:
 * - Focus trap while open
 * - Backdrop click to close
 * - Keyboard escape to close
 * - ARIA dialog attributes
 *
 * The mobile sidebar renders the full expanded nav — there's no
 * collapsed state on mobile since screen space is used fully.
 * Auto-closes when a nav item is clicked (via pathname change detection).
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SidebarNav } from "./sidebar-nav";
import { Badge } from "@/components/ui/badge";
import { APP_CONFIG } from "@/config/app";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  orgName?: string;
  plan?: string;
}

export function MobileSidebar({
  open,
  onClose,
  orgName,
  plan = "Free",
}: MobileSidebarProps) {
  const pathname = usePathname();

  // Auto-close when the user navigates to a new page
  useEffect(() => {
    onClose();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent side="left" className="w-64 p-0 flex flex-col">
        {/* Visually hidden title for screen readers */}
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation menu</SheetTitle>
        </SheetHeader>

        {/* Brand header */}
        <div className="flex h-14 items-center border-b px-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5"
            onClick={onClose}
          >
            <div className="bg-primary flex size-7 items-center justify-center rounded-md">
              <span className="text-sm font-bold text-white">S</span>
            </div>
            <span className="text-sm font-semibold">{APP_CONFIG.name}</span>
          </Link>
        </div>

        {/* Nav items — always expanded on mobile */}
        <div className="flex flex-1 flex-col overflow-y-auto">
          <SidebarNav collapsed={false} />
        </div>

        {/* Footer */}
        <div className="border-t p-3">
          <div className="flex items-center gap-2">
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-xs font-medium">
                {orgName ?? "My Organization"}
              </span>
              <span className="text-muted-foreground text-[10px]">{plan} plan</span>
            </div>
            <Badge variant="secondary" className="text-[10px]">
              {plan}
            </Badge>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
