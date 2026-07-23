"use client";

/**
 * RevenueChart — Area chart showing monthly revenue vs. target.
 *
 * Why Client Component?
 * - `useTheme()` reads localStorage to get the resolved theme (light/dark)
 *   so we can provide correct SVG fill/stroke colors to Recharts.
 *   SVG attributes don't understand CSS custom properties, so we resolve them
 *   to explicit hex values at render time.
 * - Recharts' `ResponsiveContainer` uses a ResizeObserver which requires
 *   the browser environment (not available on the server).
 *
 * ## Recharts v3 custom tooltip pattern
 * Recharts v3 removed the `TooltipProps` render-prop approach.
 * Custom tooltips now use hooks (`useIsTooltipActive`, `useActiveTooltipLabel`,
 * `useActiveTooltipDataPoints`) that read from Recharts' internal React context.
 * The tooltip component must be inside the chart's JSX tree to access this context.
 */

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  useIsTooltipActive,
  useActiveTooltipLabel,
  useActiveTooltipDataPoints,
} from "recharts";
import { formatCurrency } from "@/lib/utils";
import type { RevenuePoint } from "../data/mock";

// ─── Theme-aware chart colors ─────────────────────────────────────────────────

function useChartColors() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return {
    primary: dark ? "#818cf8" : "#6366f1",
    secondary: dark ? "#a78bfa" : "#8b5cf6",
    grid: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
    tick: dark ? "#6b7280" : "#9ca3af",
  };
}

// ─── Custom Tooltip (Recharts v3 hooks pattern) ───────────────────────────────

function RevenueTooltip() {
  const isActive = useIsTooltipActive();
  const label = useActiveTooltipLabel();
  const dataPoints = useActiveTooltipDataPoints<RevenuePoint>();
  const colors = useChartColors();

  if (!isActive || !dataPoints?.length) return null;

  const point = dataPoints[0];
  if (!point) return null;

  return (
    <div className="rounded-lg border bg-popover px-3 py-2.5 shadow-lg">
      <p className="text-muted-foreground mb-1.5 text-xs font-medium">{label}</p>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: colors.primary }}
            aria-hidden="true"
          />
          <span className="text-muted-foreground">Revenue:</span>
          <span className="font-semibold tabular-nums">
            {formatCurrency(point.revenue)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span
            className="inline-block size-2 rounded-full opacity-60"
            style={{ backgroundColor: colors.secondary }}
            aria-hidden="true"
          />
          <span className="text-muted-foreground">Target:</span>
          <span className="font-semibold tabular-nums">
            {formatCurrency(point.target)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Chart ────────────────────────────────────────────────────────────────────

type Period = "3m" | "6m" | "12m";

interface RevenueChartProps {
  data: RevenuePoint[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  const [period, setPeriod] = useState<Period>("12m");
  const colors = useChartColors();

  const sliced =
    period === "3m" ? data.slice(-3) :
    period === "6m" ? data.slice(-6) :
    data;

  return (
    <>
      {/* Period selector */}
      <div className="mb-1 flex gap-1">
        {(["3m", "6m", "12m"] as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`rounded px-2 py-0.5 text-xs font-medium transition-colors ${
              period === p
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-pressed={period === p}
          >
            {p}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={sliced}
          margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id="grad-revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.primary} stopOpacity={0.25} />
              <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="grad-target" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.secondary} stopOpacity={0.15} />
              <stop offset="95%" stopColor={colors.secondary} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: colors.tick, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: colors.tick, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) =>
              v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`
            }
            width={48}
          />

          {/* Recharts v3: custom tooltip component uses context hooks internally */}
          <Tooltip content={<RevenueTooltip />} cursor={{ stroke: colors.grid, strokeWidth: 1 }} />

          <Area
            type="monotone"
            dataKey="target"
            name="target"
            stroke={colors.secondary}
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="url(#grad-target)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            name="revenue"
            stroke={colors.primary}
            strokeWidth={2}
            fill="url(#grad-revenue)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0, fill: colors.primary }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
}
