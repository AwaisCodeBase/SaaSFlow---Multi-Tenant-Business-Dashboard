/**
 * Better Auth — Browser Client
 *
 * This is the CLIENT-SIDE auth interface. Import this in:
 * - Client Components that need session data
 * - Client Components that trigger auth mutations (login, logout, etc.)
 *
 * It is FORBIDDEN to use this in Server Components or Server Actions —
 * use auth.api directly from src/lib/auth.ts there.
 *
 * The organizationClient() plugin extends the client with org-aware methods.
 */

import { createAuthClient } from "better-auth/react";
import { organizationClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  plugins: [organizationClient()],
});

// Named exports for ergonomic use across the codebase.
// Instead of importing authClient everywhere and calling authClient.signIn,
// you can just import signIn directly.
export const {
  useSession,
  signIn,
  signOut,
  signUp,
  resetPassword,
  sendVerificationEmail,
  organization,
} = authClient;
