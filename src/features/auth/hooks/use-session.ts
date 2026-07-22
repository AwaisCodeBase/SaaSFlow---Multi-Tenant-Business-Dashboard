"use client";

/**
 * useSession hook — thin wrapper around Better Auth's useSession.
 *
 * Why wrap it?
 * - If Better Auth ever changes its API, only this file needs to change.
 * - Adds derived values (isLoading, isAuthenticated) for ergonomic use.
 * - Provides a typed return that matches our domain types.
 *
 * Usage in Client Components:
 *   const { user, isAuthenticated, isLoading } = useAppSession();
 */

import { useSession } from "@/lib/auth-client";

export function useAppSession() {
  const { data: session, isPending, error } = useSession();

  return {
    session,
    user: session?.user ?? null,
    isAuthenticated: Boolean(session),
    isLoading: isPending,
    error,
  };
}
