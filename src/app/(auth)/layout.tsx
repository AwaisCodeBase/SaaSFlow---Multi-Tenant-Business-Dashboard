import Link from "next/link";
import type { Metadata } from "next";
import { APP_CONFIG } from "@/config/app";

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_CONFIG.name}`,
    default: APP_CONFIG.name,
  },
};

/**
 * Auth Layout — Server Component
 *
 * This layout wraps all auth pages: login, register, forgot-password, etc.
 * It renders the branded two-panel design:
 * - Left panel (desktop only): brand story, feature highlights
 * - Right panel: the form (children)
 *
 * Why a separate layout for auth?
 * - Auth pages don't need the dashboard sidebar/topbar
 * - Route grouping (auth) keeps this layout isolated
 * - The URL is /login, not /(auth)/login
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* ── Left panel: brand (desktop only) ─────────────────────────────── */}
      <div className="from-primary/90 to-primary relative hidden flex-col justify-between bg-gradient-to-br p-10 lg:flex">
        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <span className="text-base font-bold text-white">S</span>
          </div>
          <span className="text-lg font-bold text-white">{APP_CONFIG.name}</span>
        </Link>

        {/* Feature highlights */}
        <div className="relative z-10 flex flex-col gap-8">
          <blockquote className="flex flex-col gap-3">
            <p className="text-lg leading-relaxed font-medium text-white/90">
              &ldquo;SaaSFlow transformed how we manage our customers and track
              revenue. It&rsquo;s the dashboard we always wanted but never had.&rdquo;
            </p>
            <footer className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
                SC
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Sarah Chen</p>
                <p className="text-xs text-white/60">CEO, Meridian Labs</p>
              </div>
            </footer>
          </blockquote>

          <ul className="flex flex-col gap-3" aria-label="Features">
            {[
              "Multi-tenant with organization isolation",
              "Real-time analytics and revenue tracking",
              "Role-based access control",
              "99.9% uptime SLA",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-sm text-white/80">
                <svg
                  className="size-4 shrink-0 text-white/60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {APP_CONFIG.name}
          </p>
          <Link href="/privacy" className="text-xs text-white/50 hover:text-white/80 transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="text-xs text-white/50 hover:text-white/80 transition-colors">
            Terms
          </Link>
        </div>
      </div>

      {/* ── Right panel: auth form ──────────────────────────────────────────── */}
      <div className="flex flex-col items-center justify-center px-6 py-12 lg:px-8">
        {/* Mobile logo — only shown on small screens */}
        <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="bg-primary flex size-8 items-center justify-center rounded-lg">
            <span className="text-base font-bold text-white">S</span>
          </div>
          <span className="text-lg font-bold">{APP_CONFIG.name}</span>
        </Link>

        {/* Form card */}
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
