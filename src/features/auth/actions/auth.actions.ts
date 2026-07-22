"use server";

/**
 * Auth Server Actions
 *
 * Why Server Actions instead of API routes for mutations?
 * - Type-safe end-to-end: no JSON.stringify/parse, no fetch()
 * - Automatic CSRF protection (Next.js enforces same-origin)
 * - Co-located with the feature that owns them
 * - Progressive enhancement: work without JavaScript
 *
 * Pattern every action follows:
 * 1. Validate input with Zod (never trust client data)
 * 2. Call Better Auth API
 * 3. Return ActionResult<T> — never throw (callers handle errors)
 * 4. Revalidate relevant cached pages on success
 */

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import type { ActionResult } from "@/types";
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  type LoginFormValues,
  type RegisterFormValues,
  type ForgotPasswordFormValues,
  type ResetPasswordFormValues,
} from "../schemas/auth.schema";

// ── Sign In ──────────────────────────────────────────────────────────────────

export async function signInAction(
  input: LoginFormValues,
  callbackUrl = "/dashboard",
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid input",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { email, password, rememberMe } = parsed.data;

  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
        // Better Auth extends the session expiry when rememberMe is true.
        // false → session expires when the browser closes (no persistent cookie).
        rememberMe: rememberMe ?? false,
        callbackURL: callbackUrl,
      },
      headers: await headers(),
    });

    return { success: true, data: undefined };
  } catch (error) {
    // Better Auth throws structured errors with a code property
    const err = error as { message?: string; code?: string };

    if (err.code === "EMAIL_NOT_VERIFIED") {
      return {
        success: false,
        error: "Please verify your email address before signing in.",
      };
    }

    if (err.code === "INVALID_EMAIL_OR_PASSWORD") {
      return {
        success: false,
        error: "Invalid email or password.",
      };
    }

    // Generic fallback — don't leak internal error messages to clients
    console.error("[Auth] signInAction error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

// ── Sign Up ──────────────────────────────────────────────────────────────────

export async function signUpAction(
  input: RegisterFormValues,
): Promise<ActionResult<{ requiresVerification: boolean }>> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid input",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, password } = parsed.data;

  try {
    await auth.api.signUpEmail({
      body: { name, email, password },
      headers: await headers(),
    });

    return {
      success: true,
      data: {
        // In production, email verification is required before signing in
        requiresVerification: process.env.NODE_ENV === "production",
      },
    };
  } catch (error) {
    const err = error as { message?: string; code?: string };

    if (err.code === "USER_ALREADY_EXISTS") {
      return {
        success: false,
        error: "An account with this email already exists.",
        fieldErrors: { email: ["This email is already registered."] },
      };
    }

    console.error("[Auth] signUpAction error:", error);
    return { success: false, error: "Registration failed. Please try again." };
  }
}

// ── Sign Out ─────────────────────────────────────────────────────────────────

export async function signOutAction(): Promise<void> {
  await auth.api.signOut({
    headers: await headers(),
  });

  // Hard redirect to clear client-side state and the session cookie
  redirect("/login" as string);
}

// ── Forgot Password ──────────────────────────────────────────────────────────

export async function forgotPasswordAction(
  input: ForgotPasswordFormValues,
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid email address",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await auth.api.requestPasswordReset({
      body: {
        email: parsed.data.email,
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
      },
      headers: await headers(),
    });

    // Always return success — we never confirm whether an email exists.
    // This prevents user enumeration attacks.
    return { success: true, data: undefined };
  } catch (error) {
    console.error("[Auth] forgotPasswordAction error:", error);
    // Still return success to prevent enumeration
    return { success: true, data: undefined };
  }
}

// ── Reset Password ────────────────────────────────────────────────────────────

export async function resetPasswordAction(
  input: ResetPasswordFormValues,
): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid input",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await auth.api.resetPassword({
      body: {
        newPassword: parsed.data.password,
        token: parsed.data.token,
      },
      headers: await headers(),
    });

    return { success: true, data: undefined };
  } catch (error) {
    const err = error as { message?: string; code?: string };

    if (err.code === "INVALID_TOKEN" || err.code === "TOKEN_EXPIRED") {
      return {
        success: false,
        error: "This reset link is invalid or has expired. Please request a new one.",
      };
    }

    console.error("[Auth] resetPasswordAction error:", error);
    return { success: false, error: "Failed to reset password. Please try again." };
  }
}

// ── Resend Verification Email ─────────────────────────────────────────────────

export async function resendVerificationEmailAction(
  email: string,
): Promise<ActionResult> {
  if (!email || !email.includes("@")) {
    return { success: false, error: "Valid email is required." };
  }

  try {
    await auth.api.sendVerificationEmail({
      body: {
        email,
        callbackURL: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
      },
      headers: await headers(),
    });

    return { success: true, data: undefined };
  } catch (error) {
    console.error("[Auth] resendVerificationEmailAction error:", error);
    return { success: false, error: "Failed to send verification email." };
  }
}

// ── Get Session (Server Component helper) ────────────────────────────────────
// Use this in layouts and pages to get the current session.
// Returns null if not authenticated.

export async function getServerSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session;
}
