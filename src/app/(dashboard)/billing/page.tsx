import type { Metadata } from "next";
export const metadata: Metadata = { title: "Billing" };
export default function BillingPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 7 — Plans, invoices, and subscription management.</p>
    </div>
  );
}
