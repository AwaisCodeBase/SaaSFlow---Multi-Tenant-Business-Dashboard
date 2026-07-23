import type { Metadata } from "next";
export const metadata: Metadata = { title: "Users" };
export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Users</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 6 — Customer table, filters, and CRUD.</p>
    </div>
  );
}
