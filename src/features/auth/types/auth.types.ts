/**
 * Auth feature types.
 * These types are derived from Better Auth's inferred types and extended
 * with our own application-specific additions.
 */

import type { AuthSession, AuthUser } from "@/lib/auth";

// Re-export so the rest of the app imports from the feature, not from lib/
export type { AuthSession, AuthUser };

// The shape of an active session with guaranteed non-null data
export type ActiveSession = NonNullable<AuthSession>;

// User with guaranteed active organization context
export type SessionWithOrg = ActiveSession & {
  session: ActiveSession["session"] & {
    activeOrganizationId: string;
  };
};
