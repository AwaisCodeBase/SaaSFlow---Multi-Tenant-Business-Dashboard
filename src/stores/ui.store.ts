/**
 * UI Store — Global UI state managed with Zustand.
 *
 * Only UI state lives here (open/closed, theme, etc.).
 * Server state (users, analytics) belongs in TanStack Query.
 *
 * The sidebar collapse state is persisted to localStorage so
 * the user's preference survives page refreshes.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  // Desktop sidebar
  sidebarCollapsed: boolean;
  // Mobile drawer
  mobileSidebarOpen: boolean;
  // Notification panel
  notificationPanelOpen: boolean;
}

interface UiActions {
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleMobileSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  toggleNotificationPanel: () => void;
  setNotificationPanelOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState & UiActions>()(
  persist(
    (set) => ({
      // Initial state
      sidebarCollapsed: false,
      mobileSidebarOpen: false,
      notificationPanelOpen: false,

      // Actions
      toggleSidebar: () =>
        set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      toggleMobileSidebar: () =>
        set((s) => ({ mobileSidebarOpen: !s.mobileSidebarOpen })),
      setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),

      toggleNotificationPanel: () =>
        set((s) => ({ notificationPanelOpen: !s.notificationPanelOpen })),
      setNotificationPanelOpen: (open) => set({ notificationPanelOpen: open }),
    }),
    {
      name: "saasflow-ui",
      // Only persist the sidebar collapse preference — not transient open/close states
      partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed }),
    },
  ),
);
