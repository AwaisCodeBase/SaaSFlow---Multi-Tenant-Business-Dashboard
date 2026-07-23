"use client";

/**
 * Topbar — Sticky header for the dashboard shell.
 *
 * Rendered as a Client Component because it contains:
 * - Mobile hamburger (event handler)
 * - SearchBar (event handler)
 * - NotificationButton (dropdown state)
 * - UserMenu (dropdown + sign-out action)
 * - ThemeToggle (reads/writes theme context)
 *
 * The Breadcrumb reads usePathname() — also requires client.
 * All sub-components are split into their own files for testability.
 */

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { AppBreadcrumb } from "./breadcrumb";
import { SearchBar } from "./search-bar";
import { NotificationButton } from "./notification-button";
import { UserMenu } from "./user-menu";

interface TopbarProps {
  onMobileMenuOpen: () => void;
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
}

export function Topbar({ onMobileMenuOpen, user }: TopbarProps) {
  return (
    <header className="bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-40 flex h-14 items-center border-b backdrop-blur-sm">
      <div className="flex w-full items-center gap-3 px-4">
        {/* ── Mobile hamburger ─────────────────────────────────────────── */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMobileMenuOpen}
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>

        {/* ── Breadcrumb ───────────────────────────────────────────────── */}
        <div className="hidden flex-1 items-center sm:flex">
          <AppBreadcrumb />
        </div>

        {/* Spacer (mobile — pushes actions to the right) */}
        <div className="flex-1 sm:hidden" />

        {/* ── Right actions ────────────────────────────────────────────── */}
        <div className="flex items-center gap-1.5">
          <SearchBar />
          <ThemeToggle />
          <NotificationButton />
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}
