"use client";

/**
 * DashboardShell — The master Client Component for the dashboard layout.
 *
 * Receives the authenticated user from the Server Layout (avoids an extra
 * client-side session fetch on first render). Orchestrates:
 * - Desktop sidebar (Framer Motion collapse animation)
 * - Mobile sidebar (Base UI Sheet drawer)
 * - Topbar (sticky header)
 * - Page content area
 *
 * Why is this a Client Component when most of it is structural?
 * Because it reads and writes the Zustand ui.store (sidebarCollapsed,
 * mobileSidebarOpen). Any component that calls a hook must be a Client Component.
 *
 * The children (actual page content) remain Server Components — they are
 * passed in as a prop, not rendered by this client component directly.
 */

import { useUiStore } from "@/stores/ui.store";
import { Sidebar } from "./sidebar";
import { MobileSidebar } from "./mobile-sidebar";
import { Topbar } from "./topbar";

interface DashboardShellProps {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
  orgName?: string;
  plan?: string;
}

export function DashboardShell({
  children,
  user,
  orgName,
  plan,
}: DashboardShellProps) {
  const { sidebarCollapsed, mobileSidebarOpen, toggleSidebar, setMobileSidebarOpen } =
    useUiStore();

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {/* Desktop sidebar — hidden on mobile via Tailwind `hidden lg:flex` inside */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        orgName={orgName}
        plan={plan}
      />

      {/* Mobile drawer sidebar */}
      <MobileSidebar
        open={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        orgName={orgName}
        plan={plan}
      />

      {/* Main content column */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Sticky topbar */}
        <Topbar
          onMobileMenuOpen={() => setMobileSidebarOpen(true)}
          user={user}
        />

        {/* Scrollable page content */}
        <main
          className="flex-1 overflow-y-auto p-4 md:p-6"
          id="main-content"
          tabIndex={-1} // allows "skip to content" links to focus this
        >
          {children}
        </main>
      </div>
    </div>
  );
}
