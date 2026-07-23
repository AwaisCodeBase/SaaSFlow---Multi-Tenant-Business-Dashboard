import type { Metadata } from "next";
import { ThemeToggleGroup } from "@/components/shared/theme-toggle";

export const metadata: Metadata = { title: "Profile Settings" };

/**
 * Profile Settings — built in Phase 8.
 * The ThemeToggleGroup below demonstrates the reusable segmented theme control.
 */
export default function ProfileSettingsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your account settings and preferences.
        </p>
      </div>

      {/* Appearance section — live now */}
      <section className="rounded-xl border p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-base font-semibold">Appearance</h2>
          <p className="text-muted-foreground text-sm mt-0.5">
            Choose how SaaSFlow looks on your device. Select a single theme or
            sync with your system settings.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Theme</label>
          {/* ThemeToggleGroup is a Client Component — safe to render from a Server page */}
          <ThemeToggleGroup className="w-64" />
          <p className="text-muted-foreground text-xs">
            Stored in your browser. Resets to System on a new device.
          </p>
        </div>
      </section>

      <p className="text-muted-foreground text-xs text-center">
        Full profile settings are built in Phase 8.
      </p>
    </div>
  );
}
