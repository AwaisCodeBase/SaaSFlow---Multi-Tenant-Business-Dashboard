import type { Metadata } from "next";
export const metadata: Metadata = { title: "Analytics" };
export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 5 — Charts, KPIs, and revenue metrics.</p>
    </div>
  );
}
