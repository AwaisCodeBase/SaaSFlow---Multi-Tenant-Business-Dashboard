import type { Metadata } from "next";
export const metadata: Metadata = { title: "Organization Settings" };
export default function OrganizationSettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Organization</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 8.</p>
    </div>
  );
}
