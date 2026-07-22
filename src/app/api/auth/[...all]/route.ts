/**
 * Better Auth — Next.js API Handler
 *
 * This single catch-all route handles ALL auth endpoints:
 * - POST /api/auth/sign-in/email          — email/password login
 * - POST /api/auth/sign-up/email          — registration
 * - POST /api/auth/sign-out               — logout
 * - GET  /api/auth/callback/github        — GitHub OAuth callback
 * - GET  /api/auth/callback/google        — Google OAuth callback
 * - POST /api/auth/forget-password        — send reset email
 * - POST /api/auth/reset-password         — apply new password
 * - GET  /api/auth/verify-email           — verify email token
 * - GET  /api/auth/get-session            — current session (used by client)
 *
 * Never add business logic here. This file is a pure passthrough.
 */

import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
