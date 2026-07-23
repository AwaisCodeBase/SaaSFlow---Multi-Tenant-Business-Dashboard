/**
 * ChartCard — Reusable card shell for charts and data visualizations.
 *
 * Provides consistent: title, description, optional action slot,
 * and a content area with the correct height for Recharts.
 *
 * This is a Server Component — only structure, no hooks.
 * The chart itself (the Recharts component) is the `children` and
 * is always a Client Component (Recharts requires browser APIs).
 */

import { cn } from "@/lib/utils";

interface ChartCardProps {
  title: string;
  description?: string;
  /** Optional element rendered in the top-right (e.g. a period selector) */
  action?: React.ReactNode;
  /** The actual chart component — must be a Client Component */
  children: React.ReactNode;
  className?: string;
}

export function ChartCard({
  title,
  description,
  action,
  children,
  className,
}: ChartCardProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-5",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-sm font-semibold leading-none">{title}</h3>
          {description && (
            <p className="text-muted-foreground text-xs leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {/* Chart area — Recharts ResponsiveContainer needs an explicit parent height */}
      <div className="h-56 w-full">{children}</div>
    </div>
  );
}
