/**
 * Next.js Middleware — Route Protection
 *
 * Runs on the EDGE before every matched request. Because it runs on the edge,
 * it cannot make Prisma calls (no Node.js runtime available).
 *
 * Strategy:
 * - Check for the Better Auth session cookie (fast, no DB call)
 * - If accessing a protected route without a cookie → redirect to /login
 * - If accessing an auth page with a cookie → redirect to /dashboard
 *
 * The cookie check is an optimistic gate — actual session validity is
 * confirmed server-side in each layout/page when auth.api.getSession()
 * is called. An expired/invalid cookie will be cleared there.
 *
 * Cookie names in Better Auth:
 * - Development (HTTP): "better-auth.session_token"
 * - Production (HTTPS): "__Secure-better-auth.session_token"
 */

import { NextResponse, type NextRequest } from "next/server";

// Routes that require authentication
const PROTECTED_PATHS = [
  "/dashboard",
  "/analytics",
  "/customers",
  "/billing",
  "/settings",
];

// Routes only accessible when NOT authenticated
const AUTH_PATHS = ["/login", "/register", "/forgot-password", "/reset-password"];

function getSessionCookie(request: NextRequest): string | undefined {
  // Better Auth uses different cookie prefixes based on HTTPS
  const secureCookie = request.cookies.get(
    "__Secure-better-auth.session_token",
  )?.value;
  const devCookie = request.cookies.get("better-auth.session_token")?.value;
  return secureCookie ?? devCookie;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);
  const isAuthenticated = Boolean(sessionCookie);

  const isProtected = PROTECTED_PATHS.some((p) => pathname.startsWith(p));
  const isAuthPage = AUTH_PATHS.some((p) => pathname.startsWith(p));

  // Unauthenticated user trying to access dashboard → send to login
  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    // Preserve the intended destination so we can redirect after login
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated user visiting login/register → send to dashboard
  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Run middleware on all routes except:
  // - _next/static (static files)
  // - _next/image (image optimization)
  // - favicon.ico
  // - Public API routes (like auth callbacks)
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth).*)"],
};
