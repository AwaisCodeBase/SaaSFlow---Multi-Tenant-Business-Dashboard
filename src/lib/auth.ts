/**
 * Better Auth — Server Configuration
 *
 * This is the single source of truth for all auth behavior:
 * - Which providers are enabled
 * - Session lifetime
 * - Email sending hooks
 * - Plugins (organization support)
 *
 * This file is SERVER-ONLY. Never import it in Client Components.
 * For the browser, use src/lib/auth-client.ts instead.
 */

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { organization } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { db } from "./db";

export const auth = betterAuth({
  // ── Database ────────────────────────────────────────────────────────────
  // Better Auth manages its own tables (user, session, account, verification,
  // organization, member, invitation) through the prisma adapter.
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),

  // ── Application URL ──────────────────────────────────────────────────────
  // Required for building correct callback URLs in emails and OAuth.
  baseURL: process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL,

  // ── Secret ──────────────────────────────────────────────────────────────
  // Used to sign session cookies. Must be at least 32 chars. Rotating this
  // invalidates all existing sessions (use with care in production).
  secret: process.env.BETTER_AUTH_SECRET,

  // ── Email & Password ────────────────────────────────────────────────────
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,

    // Require email verification before allowing sign-in.
    // Set to false during development for easier testing.
    requireEmailVerification: process.env.NODE_ENV === "production",

    // Called when a user requests a password reset.
    // Replace console.log with your email provider (Resend, SES, etc.)
    sendResetPassword: async ({ user, url }) => {
      if (process.env.NODE_ENV === "development") {
        console.log(`[Auth] Password reset link for ${user.email}: ${url}`);
        return;
      }
      // TODO: await resend.emails.send({ to: user.email, ... })
    },
  },

  // ── Email Verification ───────────────────────────────────────────────────
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      if (process.env.NODE_ENV === "development") {
        console.log(`[Auth] Verification link for ${user.email}: ${url}`);
        return;
      }
      // TODO: await resend.emails.send({ to: user.email, ... })
    },
    // Automatically send verification email after registration
    sendOnSignUp: true,
    // Auto sign-in after the user clicks the verification link
    autoSignInAfterVerification: true,
  },

  // ── Social Providers ─────────────────────────────────────────────────────
  // OAuth credentials come from env. If not set, the provider is disabled.
  // Callback URL is automatically handled by Better Auth at:
  // /api/auth/callback/github and /api/auth/callback/google
  socialProviders: {
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
          },
        }
      : {}),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {}),
  },

  // ── Session ──────────────────────────────────────────────────────────────
  session: {
    // Default session lifetime: 30 days
    expiresIn: 60 * 60 * 24 * 30,
    // Refresh the session expiry if it was last updated more than 1 day ago.
    // This means active users never get logged out.
    updateAge: 60 * 60 * 24,
    // Cookie cache reduces DB lookups on repeated requests within 5 min.
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },

  // ── Plugins ──────────────────────────────────────────────────────────────
  // organization() adds multi-tenancy: organizations, memberships, invitations.
  // nextCookies() makes server component session reads work in Next.js App Router.
  plugins: [
    organization(),
    nextCookies(), // Required for auth.api.getSession() to work in Server Components
  ],

  // ── Trusted Origins ──────────────────────────────────────────────────────
  // CSRF protection — only accept requests from these origins.
  trustedOrigins: [
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ],
});

// ── Inferred Types ──────────────────────────────────────────────────────────
// Export the types of the session and user so the rest of the app doesn't
// need to import from better-auth directly.
export type AuthSession = typeof auth.$Infer.Session;
export type AuthUser = typeof auth.$Infer.Session.user;
