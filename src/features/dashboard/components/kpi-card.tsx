/**
 * KpiCard — Individual KPI metric card.
 *
 * Renders as a Server Component — no hooks, no browser APIs.
 * The sparkline is a hand-rolled SVG path (not a Recharts instance)
 * to avoid the overhead of 4 separate chart libraries just for tiny lines.
 *
 * The `invertTrend` prop handles cases where a decrease is actually positive
 * — e.g. "Pending Invoices": fewer is better, so a -18% change is shown in green.
 */

import { type LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatCurrency, formatCompactNumber, cn } from "@/lib/utils";

// ─── Sparkline ────────────────────────────────────────────────────────────────
// Pure SVG, no Recharts dependency. Width/height in px.

interface SparklineProps {
  data: number[];
  color: string; // hex or oklch CSS color value
  width?: number;
  height?: number;
}

function Sparkline({ data, color, width = 64, height = 24 }: SparklineProps) {
  if (data.length < 2) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pad = 2; // px padding so the stroke doesn't clip at edges

  const points = data.map((v, i) => ({
    x: pad + (i / (data.length - 1)) * (width - pad * 2),
    y: pad + (1 - (v - min) / range) * (height - pad * 2),
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  // Area fill path — close back along the bottom
  const areaPath = [
    linePath,
    `L ${points[points.length - 1]!.x.toFixed(1)} ${height}`,
    `L ${points[0]!.x.toFixed(1)} ${height}`,
    "Z",
  ].join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      {/* Area fill */}
      <path d={areaPath} fill={color} fillOpacity={0.12} />
      {/* Line */}
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Terminal dot */}
      <circle
        cx={points[points.length - 1]!.x}
        cy={points[points.length - 1]!.y}
        r={2.5}
        fill={color}
      />
    </svg>
  );
}

// ─── KpiCard ─────────────────────────────────────────────────────────────────

type ValueFormat = "currency" | "number" | "percent" | "count";

export interface KpiCardProps {
  title: string;
  value: number;
  /** How to format the raw value */
  format?: ValueFormat;
  /** % change vs. previous period */
  change: number;
  changeLabel?: string;
  icon: LucideIcon;
  /** Tailwind bg class for the icon container (e.g. "bg-indigo-500/10") */
  iconBg?: string;
  /** Tailwind text class for the icon (e.g. "text-indigo-600") */
  iconColor?: string;
  sparkline?: number[];
  /** The sparkline/trend color (hex or CSS color) */
  sparklineColor?: string;
  /**
   * When true, a negative change is displayed in green (it's a good thing).
   * Example: "Pending Invoices" — fewer is better.
   */
  invertTrend?: boolean;
}

function formatValue(value: number, format: ValueFormat): string {
  switch (format) {
    case "currency":
      return formatCurrency(value);
    case "percent":
      return `${value.toFixed(1)}%`;
    case "count":
      return formatCompactNumber(value);
    default:
      return value.toLocaleString();
  }
}

export function KpiCard({
  title,
  value,
  format = "number",
  change,
  changeLabel = "vs last month",
  icon: Icon,
  iconBg = "bg-primary/10",
  iconColor = "text-primary",
  sparkline,
  sparklineColor = "#6366f1",
  invertTrend = false,
}: KpiCardProps) {
  // Determine if the trend is "good" (should show green)
  const isPositive = invertTrend ? change < 0 : change > 0;
  const isNeutral = change === 0;

  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;

  const trendClasses = cn(
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
    isNeutral && "bg-muted text-muted-foreground",
    !isNeutral && isPositive && "bg-green-500/10 text-green-600 dark:text-green-400",
    !isNeutral && !isPositive && "bg-red-500/10 text-red-600 dark:text-red-400",
  );

  return (
    <div className="bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-5 transition-shadow hover:shadow-sm">
      {/* Row 1: icon + title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={cn("flex size-8 items-center justify-center rounded-lg", iconBg)}>
            <Icon className={cn("size-4", iconColor)} aria-hidden="true" />
          </div>
          <span className="text-muted-foreground text-sm font-medium">{title}</span>
        </div>
        {/* Sparkline — top-right */}
        {sparkline && sparkline.length >= 2 && (
          <Sparkline data={sparkline} color={sparklineColor} />
        )}
      </div>

      {/* Row 2: big value */}
      <div>
        <p className="text-2xl font-bold tracking-tight tabular-nums">
          {formatValue(value, format)}
        </p>
      </div>

      {/* Row 3: trend pill */}
      <div className="flex items-center gap-2">
        <span className={trendClasses} aria-label={`${isPositive ? "Up" : isNeutral ? "No change" : "Down"} ${Math.abs(change).toFixed(1)}%`}>
          <TrendIcon className="size-3" aria-hidden="true" />
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="text-muted-foreground text-xs">{changeLabel}</span>
      </div>
    </div>
  );
}
