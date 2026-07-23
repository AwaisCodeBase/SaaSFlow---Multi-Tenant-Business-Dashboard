import type { Metadata } from "next";
import { DollarSign, Users, TrendingUp, FileWarning } from "lucide-react";
import { Suspense } from "react";

import { ChartCard } from "@/components/shared/chart-card";
import { KpiCard } from "@/features/dashboard/components/kpi-card";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { UserGrowthChart } from "@/features/dashboard/components/user-growth-chart";
import { ActivityFeed } from "@/features/dashboard/components/activity-feed";
import { NotificationsPanel } from "@/features/dashboard/components/notifications-panel";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import {
  MOCK_KPI,
  MOCK_REVENUE,
  MOCK_USER_GROWTH,
  MOCK_ACTIVITY,
  MOCK_NOTIFICATIONS,
} from "@/features/dashboard/data/mock";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Dashboard Home — Server Component.
 *
 * ## How this connects to the database (when ready)
 *
 * Replace the MOCK_* imports with async data-access functions:
 *
 *   import { getDashboardKpis } from "@/features/dashboard/data/queries";
 *   import { getRecentActivity }  from "@/features/dashboard/data/queries";
 *
 *   // Run all queries in parallel — no waterfalling
 *   const [kpis, activity, notifications] = await Promise.all([
 *     getDashboardKpis(session.user.organizationId),
 *     getRecentActivity(session.user.organizationId, { limit: 6 }),
 *     getNotifications(session.user.id, { unreadOnly: false, limit: 4 }),
 *   ]);
 *
 * The components below are pure presentations — they don't care where the data
 * came from. This separation is intentional (Clean Architecture: UI layer is
 * isolated from data-access layer).
 *
 * ## Caching strategy
 *   - KPIs: `unstable_cache` with 5-minute revalidation
 *   - Activity feed: no cache (real-time feel)
 *   - Charts: `unstable_cache` with 1-hour revalidation
 *   - Invalidate with `revalidateTag('dashboard')` after any mutation
 */
export default function DashboardPage() {
  const kpi = MOCK_KPI;

  return (
    <div className="flex flex-col gap-6">
      {/* ── Page Header ──────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* ── KPI Cards (4-col grid) ────────────────────────────────────────── */}
      <section aria-label="Key performance indicators">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Total Revenue"
            value={kpi.totalRevenue.value}
            format="currency"
            change={kpi.totalRevenue.change}
            changeLabel="vs last month"
            icon={DollarSign}
            iconBg="bg-indigo-500/10"
            iconColor="text-indigo-600 dark:text-indigo-400"
            sparkline={kpi.totalRevenue.sparkline}
            sparklineColor="#6366f1"
          />
          <KpiCard
            title="Active Users"
            value={kpi.activeUsers.value}
            format="count"
            change={kpi.activeUsers.change}
            changeLabel="vs last month"
            icon={Users}
            iconBg="bg-blue-500/10"
            iconColor="text-blue-600 dark:text-blue-400"
            sparkline={kpi.activeUsers.sparkline}
            sparklineColor="#3b82f6"
          />
          <KpiCard
            title="Monthly Growth"
            value={kpi.monthlyGrowth.value}
            format="percent"
            change={kpi.monthlyGrowth.change}
            changeLabel="vs last month"
            icon={TrendingUp}
            iconBg="bg-green-500/10"
            iconColor="text-green-600 dark:text-green-400"
            sparkline={kpi.monthlyGrowth.sparkline}
            sparklineColor="#22c55e"
          />
          <KpiCard
            title="Pending Invoices"
            value={kpi.pendingInvoices.value}
            format="number"
            change={kpi.pendingInvoices.change}
            changeLabel="vs last week"
            icon={FileWarning}
            iconBg="bg-amber-500/10"
            iconColor="text-amber-600 dark:text-amber-400"
            sparkline={kpi.pendingInvoices.sparkline}
            sparklineColor="#f59e0b"
            invertTrend
          />
        </div>
      </section>

      {/* ── Charts Row ───────────────────────────────────────────────────── */}
      <section
        className="grid gap-4 lg:grid-cols-7"
        aria-label="Revenue and growth charts"
      >
        {/* Revenue Overview — wider (4/7 columns) */}
        <div className="lg:col-span-4">
          <ChartCard
            title="Revenue Overview"
            description="Monthly revenue vs. target — last 12 months"
          >
            {/* Suspense boundary: chart is a Client Component — React will
                render the fallback until the component tree resolves on the
                client after hydration. */}
            <Suspense fallback={<ChartSkeleton />}>
              <RevenueChart data={MOCK_REVENUE} />
            </Suspense>
          </ChartCard>
        </div>

        {/* User Growth — narrower (3/7 columns) */}
        <div className="lg:col-span-3">
          <ChartCard
            title="User Growth"
            description="New vs. churned users per month"
          >
            <Suspense fallback={<ChartSkeleton />}>
              <UserGrowthChart data={MOCK_USER_GROWTH} />
            </Suspense>
          </ChartCard>
        </div>
      </section>

      {/* ── Bottom Row: Activity + Right Column ──────────────────────────── */}
      <section
        className="grid gap-4 lg:grid-cols-7"
        aria-label="Activity and actions"
      >
        {/* Recent Activity — wider */}
        <div className="lg:col-span-4">
          <ActivityFeed items={MOCK_ACTIVITY} />
        </div>

        {/* Right column: Notifications + Quick Actions */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <NotificationsPanel notifications={MOCK_NOTIFICATIONS} />
          <QuickActions />
        </div>
      </section>
    </div>
  );
}

// ── Chart Skeleton ─────────────────────────────────────────────────────────────
// Shown while the Client Component hydrates. Matches the chart height (h-56).

function ChartSkeleton() {
  return (
    <div className="flex h-full items-end gap-1 px-2 pb-2" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-muted flex-1 animate-pulse rounded-sm"
          style={{ height: `${30 + Math.random() * 60}%` }}
        />
      ))}
    </div>
  );
}
