/**
 * Dashboard Mock Data
 *
 * This file serves as the single source of truth for all mock data in Phase 5.
 * Every interface here mirrors the shape you'd get from a Prisma query or an
 * API route in production. Swapping mock → real data is a one-file change.
 *
 * ## How to connect to the database later (Phase 6+)
 *
 * 1. Create a data-access function in `src/features/dashboard/data/queries.ts`
 *    that calls `db.invoice.aggregate(...)`, `db.customer.count(...)`, etc.
 *
 * 2. The dashboard page is a Server Component — call those async functions
 *    directly: `const kpis = await getDashboardKpis(orgId)`
 *
 * 3. Pass the result as props to the presentation components below.
 *    The components don't care whether the data came from Prisma or this file.
 *
 * 4. Wrap independent queries in `Promise.all([...])` for parallel execution.
 *    Never await them sequentially — that's N × round-trip latency.
 *
 * 5. Cache aggressively:
 *    - `unstable_cache` from next/cache with a `revalidate` of 60–300s for KPIs
 *    - `revalidate: 0` for activity feeds (real-time feel)
 *    - Tag-based revalidation (`revalidateTag('dashboard-kpis')`) after mutations
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface KpiMetric {
  value: number;
  change: number;      // % change vs. previous period (negative = decrease)
  sparkline: number[]; // last 9 data points for the mini sparkline
}

export interface KpiSummary {
  totalRevenue: KpiMetric;
  activeUsers: KpiMetric;
  monthlyGrowth: KpiMetric;
  pendingInvoices: KpiMetric;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  target: number;
  expenses: number;
}

export interface UserGrowthPoint {
  month: string;
  new: number;
  churned: number;
}

export type ActivityType =
  | "payment_received"
  | "user_signup"
  | "subscription_upgraded"
  | "invoice_created"
  | "user_churned"
  | "export_completed";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  actor: string;
  avatarFallback: string;
  timestamp: string;
  amount?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  type: "info" | "success" | "warning" | "error";
  timestamp: string;
}

// ─── KPI Summary ─────────────────────────────────────────────────────────────

export const MOCK_KPI: KpiSummary = {
  totalRevenue: {
    value: 128400,
    change: 8.2,
    sparkline: [45800, 52300, 61200, 48900, 54100, 63400, 71200, 84600, 128400],
  },
  activeUsers: {
    value: 2847,
    change: 3.4,
    sparkline: [2201, 2318, 2445, 2397, 2512, 2634, 2701, 2789, 2847],
  },
  monthlyGrowth: {
    value: 12.5,
    change: 2.1,
    sparkline: [8.2, 9.1, 8.7, 10.2, 9.8, 11.1, 10.5, 10.3, 12.5],
  },
  pendingInvoices: {
    value: 23,
    change: -18.5, // decrease is positive for pending invoices — handled in the card
    sparkline: [42, 38, 31, 29, 27, 35, 29, 26, 23],
  },
};

// ─── Revenue Chart (12 months rolling) ───────────────────────────────────────

export const MOCK_REVENUE: RevenuePoint[] = [
  { month: "Aug", revenue: 38200, target: 35000, expenses: 12000 },
  { month: "Sep", revenue: 42500, target: 38000, expenses: 13200 },
  { month: "Oct", revenue: 45800, target: 41000, expenses: 14100 },
  { month: "Nov", revenue: 52300, target: 44000, expenses: 15800 },
  { month: "Dec", revenue: 61200, target: 48000, expenses: 18400 },
  { month: "Jan", revenue: 48900, target: 52000, expenses: 14200 },
  { month: "Feb", revenue: 54100, target: 54000, expenses: 16300 },
  { month: "Mar", revenue: 59800, target: 57000, expenses: 17900 },
  { month: "Apr", revenue: 63400, target: 60000, expenses: 19000 },
  { month: "May", revenue: 71200, target: 63000, expenses: 21300 },
  { month: "Jun", revenue: 84600, target: 68000, expenses: 25400 },
  { month: "Jul", revenue: 128400, target: 75000, expenses: 38500 },
];

// ─── User Growth (12 months rolling) ─────────────────────────────────────────

export const MOCK_USER_GROWTH: UserGrowthPoint[] = [
  { month: "Aug", new: 98, churned: 12 },
  { month: "Sep", new: 117, churned: 9 },
  { month: "Oct", new: 127, churned: 14 },
  { month: "Nov", new: 143, churned: 11 },
  { month: "Dec", new: 158, churned: 17 },
  { month: "Jan", new: 104, churned: 22 },
  { month: "Feb", new: 139, churned: 13 },
  { month: "Mar", new: 162, churned: 15 },
  { month: "Apr", new: 171, churned: 10 },
  { month: "May", new: 189, churned: 14 },
  { month: "Jun", new: 213, churned: 11 },
  { month: "Jul", new: 247, churned: 8 },
];

// ─── Activity Feed ────────────────────────────────────────────────────────────

export const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: "act-1",
    type: "payment_received",
    title: "Payment received",
    description: "Invoice #INV-0089 paid in full",
    actor: "Acme Corp",
    avatarFallback: "AC",
    timestamp: "2 minutes ago",
    amount: 2400,
  },
  {
    id: "act-2",
    type: "user_signup",
    title: "New user registered",
    description: "Joined via Google OAuth",
    actor: "Jane Smith",
    avatarFallback: "JS",
    timestamp: "18 minutes ago",
  },
  {
    id: "act-3",
    type: "subscription_upgraded",
    title: "Subscription upgraded",
    description: "Free → Pro plan",
    actor: "TechStart Inc.",
    avatarFallback: "TI",
    timestamp: "1 hour ago",
    amount: 99,
  },
  {
    id: "act-4",
    type: "invoice_created",
    title: "Invoice created",
    description: "Invoice #INV-0090 — Net 30",
    actor: "Globex Corp",
    avatarFallback: "GC",
    timestamp: "3 hours ago",
    amount: 5800,
  },
  {
    id: "act-5",
    type: "user_churned",
    title: "Subscription cancelled",
    description: "Reason: Switching to competitor",
    actor: "Initech LLC",
    avatarFallback: "IL",
    timestamp: "5 hours ago",
    amount: 49,
  },
  {
    id: "act-6",
    type: "export_completed",
    title: "Data export completed",
    description: "Customer report — July 2026",
    actor: "System",
    avatarFallback: "SY",
    timestamp: "8 hours ago",
  },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "MRR milestone reached",
    body: "Your MRR crossed $100K for the first time. 🎉",
    read: false,
    type: "success",
    timestamp: "Just now",
  },
  {
    id: "notif-2",
    title: "3 invoices overdue",
    body: "Invoices #INV-0071, #INV-0075, #INV-0082 are past due.",
    read: false,
    type: "warning",
    timestamp: "1 hour ago",
  },
  {
    id: "notif-3",
    title: "New team member invited",
    body: "mark@example.com has accepted the invitation.",
    read: false,
    type: "info",
    timestamp: "3 hours ago",
  },
  {
    id: "notif-4",
    title: "Backup completed",
    body: "Daily database backup completed successfully.",
    read: true,
    type: "info",
    timestamp: "6 hours ago",
  },
];
