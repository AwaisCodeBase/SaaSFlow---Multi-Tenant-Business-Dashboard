import type { Metadata } from "next";
export const metadata: Metadata = { title: "Team Settings" };
export default function TeamSettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Team</h1>
      <p className="text-muted-foreground text-sm">Built in Phase 8.</p>
    </div>
  );
}
