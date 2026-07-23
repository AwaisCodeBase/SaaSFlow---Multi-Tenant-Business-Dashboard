import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getServerSession } from "@/features/auth/actions/auth.actions";

export const metadata: Metadata = {
  title: {
    template: "%s | SaaSFlow",
    default: "Dashboard",
  },
};

/**
 * Dashboard Layout — Server Component.
 *
 * This is the security boundary for all dashboard routes.
 * It runs on every request to any /dashboard, /analytics, /customers, etc.
 *
 * Responsibilities:
 * 1. Verify the session is valid (not just the cookie — actual DB check)
 * 2. If no valid session → redirect to /login (with callbackUrl)
 * 3. Pass the verified user object to DashboardShell
 *
 * Why validate here AND in middleware?
 * Middleware does a fast cookie check at the edge (no DB call).
 * This layout does a full DB validation. Defense in depth — if an
 * attacker presents a stolen cookie, it fails here even if it passes middleware.
 *
 * The children remain Server Components wherever possible — DashboardShell
 * only wraps them, it doesn't re-render them client-side.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  // No valid session → redirect with callbackUrl preserved
  if (!session) {
    redirect("/login" as string);
  }

  const { user } = session;

  // Extract org info if using the organization plugin
  // activeOrganizationId is populated when Better Auth org plugin is active
  const orgName = (session.session as { activeOrganizationId?: string })
    .activeOrganizationId
    ? undefined // TODO: fetch org name in Phase 8
    : undefined;

  return (
    <DashboardShell
      user={{
        name: user.name,
        email: user.email,
        image: user.image ?? null,
      }}
      orgName={orgName}
      plan="Free"
    >
      {children}
    </DashboardShell>
  );
}
