import type { Metadata } from "next";
export const metadata: Metadata = { title: "Subscriptions" };
export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Subscriptions</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 7.</p>
    </div>
  );
}
